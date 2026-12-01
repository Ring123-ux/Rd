"""Wrap the original 2.0 UI with first-party account storage and town tools."""
from pathlib import Path
import json

ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'dollfit/assets/cottage-v2/manifest.json').read_text(encoding='utf-8-sig'))
source=ROOT/'dollfit/assets/cottage-v2/source/index.html'
html=source.read_text(encoding='utf-8-sig')
game=manifest.get('game') or manifest.get('bundle')
if isinstance(game,dict):game=game.get('url') or game.get('path')
if not game:raise ValueError('Missing game bundle URL in cottage-v2 manifest')
if not game.startswith('/'):game='/assets/cottage-v2/'+game
html=html.replace('href="style.css"',f'href="{manifest["style"]}"')
html=html.replace('href="icon.svg"','href="/assets/cottage-v2/icon.svg"')
html=html.replace('<script defer src="dist/game.js"></script>',f'<meta name="cottage-game" content="{game}"><link rel="stylesheet" href="cottage-cloud.css?v=20261202-strip"><link rel="stylesheet" href="decor-strip.css?v=20261202"><script defer src="decor-strip.js?v=20261202"></script><script defer src="cottage-cloud.js?v=20261202-strip"></script>')
html=html.replace('<title>森间小筑 · MOSS & LIGHT</title>','<title>我的整栋小家 · 娃衣小筑</title><meta name="dollfit-frontend-version" content="2026.12.02-decor-strip"><meta name="referrer" content="same-origin">')
html=html.replace('id="loading"><div','id="loading"><div').replace('<p>正在为你打开一扇窗……</p>','<p id="cloud-loading-text">正在读取你的小家存档…</p>')
html=html.replace('<span>森间小筑<small>MOSS & LIGHT</small></span>','<span>娃衣小筑<small>MY LITTLE COTTAGE</small></span>')
overlay='''
<span id="cloud-owner"></span>
<nav id="cloud-tools" aria-label="小家与账号功能" hidden><button id="cloud-back">回到小镇</button><button id="cloud-wardrobe">我的衣柜</button><button id="cloud-design">设计娃衣</button><button id="cloud-pet">我的猫咪</button><button id="cloud-album">小家相册</button><button id="cloud-retry" hidden>重试同步 / 导出</button><button id="cloud-export" hidden>导出未同步草稿</button><button id="cloud-leave" hidden>保留草稿并返回</button></nav>
<p id="cloud-notice" role="status" hidden></p><button id="cloud-reload" hidden>重新载入小家</button>
<section id="cloud-login" class="cloud-overlay" hidden><form id="cloud-login-form" class="cloud-card"><h2>把喜欢的家，存进自己的账号</h2><p>登录后回到这间小家，装修、猫咪与收藏都会跟随账号。</p><label id="cloud-nickname-row">测试版昵称<input id="cloud-nickname" maxlength="24" autocomplete="nickname"></label><label class="cloud-check"><input id="cloud-login-mode" type="checkbox">使用已有账号和密码</label><div id="cloud-password-fields" hidden><label>用户名<input id="cloud-username" autocomplete="username"></label><label>密码<input id="cloud-password" type="password" autocomplete="current-password"></label></div><p id="cloud-login-error" role="alert"></p><button id="cloud-login-submit" class="primary">登录并回家</button><p><a href="world.html">先去小镇看看</a></p></form></section>
<section id="cloud-pet-panel" class="cloud-overlay" hidden><form id="cloud-pet-form" class="cloud-card"><button id="pet-panel-close" class="cloud-close" type="button" aria-label="关闭宠物窗口">×</button><h2>家里的小小陪伴</h2><label>猫咪名字<input id="cloud-pet-name" maxlength="16" required></label><label>毛色<select id="cloud-pet-coat"><option value="honey">奶糖橘</option><option value="cream">奶油白</option><option value="gray">雾灰色</option></select></label><label class="cloud-check"><input id="cloud-pet-enabled" type="checkbox">让猫咪住在小家里</label><label class="cloud-check"><input id="cloud-pet-follow" type="checkbox">出门时跟随我逛小镇</label><p id="cloud-pet-stats"></p><div class="cloud-row"><button id="cloud-stroke" type="button">摸摸它</button><button id="cloud-feed" type="button">添一份饭</button></div><p>离线也能在小镇陪伴你；猫咪设置和互动次数需要联网保存。</p><button class="primary">保存猫咪设置</button></form></section>
<section id="cloud-album-panel" class="cloud-overlay" hidden><div class="cloud-card"><button id="album-close" class="cloud-close" aria-label="关闭私人相册">×</button><h2>小家的生活相册</h2><p>仅你可见。点照片可以下载保存。</p><div id="cloud-album-grid"></div><p id="album-empty">还没有照片，用“留住此刻”拍下第一张吧。</p><nav class="cottage-pager"><button id="album-prev">上一页</button><span id="album-page"></span><button id="album-next">下一页</button></nav></div></section>
'''
html=html.replace('</body>',overlay+'</body>')
(ROOT/'dollfit/cottage.html').write_text(html,encoding='utf-8')
print('Built account-owned cottage.html',game)
