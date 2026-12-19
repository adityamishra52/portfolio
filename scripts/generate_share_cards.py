# Draws the 1200 x 630 link-preview cards shown when a page is shared on LinkedIn, WhatsApp, X...
# Run by hand after changing a title: python scripts/generate_share_cards.py (needs Pillow, Windows fonts).
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
PHOTO = Image.open(os.path.join(PUBLIC, "aditaya-kumar-mishra.jpg")).convert("RGB")
W, H, PANEL = 1200, 630, 440
BG, WHITE, TEAL, MUTED = (11, 17, 30), (248, 250, 252), (45, 212, 191), (170, 184, 204)


def font(name, size):
    return ImageFont.truetype(f"C:/Windows/Fonts/{name}", size)


def wrap(draw, text, face, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if line and draw.textlength(trial, font=face) > width:
            lines.append(line)
            line = word
        else:
            line = trial
    return lines + [line]


def card(out, kicker, title, lines, title_size):
    im = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(im)
    photo = PHOTO.resize((H, H), Image.LANCZOS)
    left = (H - PANEL) // 2
    im.paste(photo.crop((left, 0, left + PANEL, H)), (W - PANEL, 0))
    draw.rectangle([W - PANEL - 8, 0, W - PANEL - 1, H], fill=TEAL)

    x, room = 64, W - PANEL - 8 - 64 - 40
    draw.text((x, 64), kicker, font=font("segoeuib.ttf", 26), fill=TEAL)
    face = font("seguibl.ttf", title_size)
    y = 116
    for line in wrap(draw, title, face, room):
        draw.text((x, y), line, font=face, fill=WHITE)
        y += int(title_size * 1.16)
    y += 24
    for text, size, colour, name in lines:
        face = font(name, size)
        for line in wrap(draw, text, face, room):
            draw.text((x, y), line, font=face, fill=colour)
            y += int(size * 1.4)
        y += 8
    assert y < H - 84, f"{out}: text runs into the address line ({y})"
    draw.text((x, H - 76), "aditaya-portfolio.vercel.app", font=font("seguisb.ttf", 25), fill=MUTED)
    path = os.path.join(PUBLIC, out)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, quality=90, optimize=True, progressive=True)
    print(out, os.path.getsize(path) // 1024, "KB")


card(
    "share-card.jpg", "PORTFOLIO", "Aditaya Kumar Mishra",
    [
        ("Web Developer & Full Stack Developer", 33, TEAL, "segoeuib.ttf"),
        ("React, Node.js, MongoDB, AI web apps, SEO", 27, WHITE, "segoeui.ttf"),
        ("Editor-in-Chief, JAISW. Author of The Thread Between Us.", 25, MUTED, "segoeui.ttf"),
    ],
    76,
)
BYLINE = [("Aditaya Kumar Mishra", 30, TEAL, "segoeuib.ttf"), ("Web Developer & Full Stack Developer", 25, MUTED, "segoeui.ttf")]
card("articles/make-google-recognise-your-name.jpg", "ARTICLE", "How to get Google to recognise your name", BYLINE, 62)
card("articles/react-vite-seo-prerender-meta-tags.jpg", "ARTICLE", "Why Google treats every page of your React app as the homepage", BYLINE, 52)
