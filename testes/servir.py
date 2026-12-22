import sys,functools
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
class S(ThreadingHTTPServer): request_queue_size=int(sys.argv[2])
class H(SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
S(("127.0.0.1",int(sys.argv[1])),functools.partial(H,directory="site")).serve_forever()
