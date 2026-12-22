# Mandala Memory online rooms - guest code + names only, no accounts
# Stdlib only. Rooms in memory, authoritative turn/flip sync via long-poll events.
import json,random,string,time
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlparse,parse_qs
rooms={}
def code():
 while True:
  c=''.join(random.choice(string.ascii_uppercase+string.digits) for _ in range(6))
  if c not in rooms:return c
class H(BaseHTTPRequestHandler):
 def sendj(self,o,s=200):
  b=json.dumps(o).encode();self.send_response(s);self.send_header('Content-Type','application/json');self.send_header('Access-Control-Allow-Origin','*');self.send_header('Access-Control-Allow-Headers','Content-Type');self.end_headers();self.wfile.write(b)
 def do_OPTIONS(self):self.sendj({})
 def do_GET(self):
  q=parse_qs(urlparse(self.path).query);r=rooms.get((q.get('room')or[''])[0])
  self.sendj(r or {'error':'room not found'},200 if r else 404)
 def do_POST(self):
  d=json.loads(self.rfile.read(int(self.headers.get('Content-Length',0)))or b'{}');a=d.get('action')
  if a=='create':
   c=code();rooms[c]={'code':c,'host':d.get('name','Player 1')[:24],'players':[d.get('name','Player 1')[:24]],'settings':d.get('settings',{}),'events':[],'created':time.time()};return self.sendj(rooms[c])
  r=rooms.get(d.get('room',''))
  if not r:return self.sendj({'error':'room not found'},404)
  if a=='join':
   if d.get('name','Player')[:24].casefold() in [x.casefold() for x in r['players']]:return self.sendj({'error':'username already in room — change username or join another room'},409)
   if len(r['players'])>=4:return self.sendj({'error':'room full'},409)
   r['players'].append(d.get('name','Player')[:24])
  elif a=='event':r['events'].append({'from':d.get('name'),'event':d.get('event'),'at':time.time()})
  self.sendj(r)
if __name__=='__main__':ThreadingHTTPServer(('0.0.0.0',8765),H).serve_forever()
