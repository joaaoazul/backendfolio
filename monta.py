"""Monta o site estatico em site/ a partir de fonte.html e fonte-en.html. Corre-se na raiz: python monta.py"""
import os,re,shutil,json
from PIL import Image
os.makedirs("site/img",exist_ok=True)
Image.open("fontes/img/joao.png").save("site/img/joao.webp",quality=88)
Image.open("fontes/img/joao.png").convert("RGB").save("site/img/joao.jpg",quality=88)
Image.open("fontes/img/quota.png").save("site/img/quota.webp",quality=88)
for n in("t-hoje","t-cal","t-ferias","a-painel","a-hoje","a-corrida"):shutil.copy(f"fontes/img/{n}.webp","site/img/")
shutil.copy("fontes/site.js","site/");shutil.copy("fontes/ls.woff2","site/league-spartan.woff2");shutil.copy("fontes/Joao-Azul-CV.pdf","site/")
shutil.copy("fontes/favicon.svg","site/");shutil.copy("fontes/img/icone-telemovel.png","site/apple-touch-icon.png")
Image.open("fontes/img/icone-48.png").save("site/favicon.ico",sizes=[(16,16),(32,32),(48,48)])
D="https://joaoazul.dev"
for ent,sai,outra,url in(("fonte.html","index.html","/en","/"),("fonte-en.html","en.html","/","/en")):
    s=open("fontes/"+ent,encoding="utf-8").read().replace("@outra@",outra).replace("@fonte@","/league-spartan.woff2").replace("@foto@","/img/joao.webp").replace("@quota@","/img/quota.webp").replace('href="Joao-Azul-CV.pdf"','href="/Joao-Azul-CV.pdf"')
    s=re.sub(r"@([ta]-[a-z]+)@",r"/img/\1.webp",s)
    def medida(m):
        w,h=Image.open("site"+m[1]).size;return m[0].split("src=")[0]+f'src="{m[1]}" width="{w}" height="{h}"'+('' if "joao" in m[1] else ' loading="lazy"')
    s=re.sub(r'<img (?:id="\w+" )?src="([^"]+)"',medida,s)
    t=re.search("<title>(.*?)</title>",s)[1];d=re.search('name="description" content="(.*?)"',s)[1]
    s=s.replace("<style>",f'<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="canonical" href="{D}{url}"><link rel="alternate" hreflang="pt" href="{D}/"><link rel="alternate" hreflang="en" href="{D}/en"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:image" content="{D}/img/joao.jpg"><meta property="og:url" content="{D}{url}">\n<style>',1).replace("img{display:block;max-width:100%}","img{display:block;max-width:100%;height:auto}")
    assert not re.search(r"@[a-z-]+@",s)
    open("site/"+sai,"w",encoding="utf-8").write(s)
json.dump({"framework":None,"buildCommand":"","installCommand":"","outputDirectory":"site","cleanUrls":True,"redirects":[{"source":"/static/assets/cv/:f*","destination":"/Joao-Azul-CV.pdf","permanent":False}],"headers":[{"source":"/(.*)","headers":[{"key":"X-Content-Type-Options","value":"nosniff"},{"key":"X-Frame-Options","value":"DENY"},{"key":"Referrer-Policy","value":"strict-origin-when-cross-origin"},{"key":"Content-Security-Policy","value":"default-src 'none'; img-src 'self'; font-src 'self'; script-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}]}]},open("vercel.json","w"),indent=2)
print("ok",sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk("site") for f in fs)//1024,"KB")
