import socket,ssl,base64,os,struct,json,sys,urllib.parse,time
u=urllib.parse.urlsplit(sys.argv[1]);port=u.port or (443 if u.scheme=='wss' else 80)
s=socket.create_connection((u.hostname,port),timeout=10)
if u.scheme=='wss':s=ssl.create_default_context().wrap_socket(s,server_hostname=u.hostname)
s.settimeout(20)
key=base64.b64encode(os.urandom(16)).decode()
path=u.path+('?' + u.query if u.query else '')
s.sendall(f'GET {path} HTTP/1.1\r\nHost: {u.netloc}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n\r\n'.encode())
b=b''
while b'\r\n\r\n' not in b:b+=s.recv(1)
print(b.split(b'\r\n')[0].decode(),flush=True)
assert b' 101 ' in b
payload=json.dumps({'type':'mse','value':'avc1.640029,mp4a.40.2'}).encode()
mask=os.urandom(4)
s.sendall(bytes([129,128|len(payload)])+mask+bytes(x^mask[i%4] for i,x in enumerate(payload)))
def exact(n):
 b=b''
 while len(b)<n:
  x=s.recv(n-len(b))
  if not x:raise EOFError('WebSocket closed before media')
  b+=x
 return b
total=0;start=time.time()
while time.time()-start<10 or total==0:
 h=exact(2);n=h[1]&127
 if n==126:n=struct.unpack('!H',exact(2))[0]
 if n==127:n=struct.unpack('!Q',exact(8))[0]
 p=exact(n)
 if h[0]&15==1:
  print(p.decode(),flush=True)
  assert json.loads(p).get('type')!='error'
 elif h[0]&15==2:total+=len(p)
print('Media bytes:',total,'duration:',round(time.time()-start,1),flush=True)
s.close()
