# The Chen Group | Soochow University

[Open the English home page](site/index.html) · [Desktop preview](preview-desktop.jpg) · [Mobile preview](preview-mobile.jpg) · [Download the static site](suda-fullerene-site.zip)

The site introduces Prof. Ning Chen’s group, its work on endohedral fullerenes, research papers and group life. Visitors can read the pages offline, navigate by subject and contact the group. There are no logins, forms, tracking services or external scripts.

## 1. Pages and visitor tasks

The six main navigation links open individual HTML files. News has its own archive, reached from Home. Every page includes a link back to the home page and the group’s postal address.

| Page | What visitors can do |
| --- | --- |
| [Home](site/index.html) | Browse a crossfading slideshow with News alongside it. Read the introduction below the slideshow or contact Prof. Chen below News. |
| [Members](site/members.html) | Read the full directory on a single page. Choose one of seven section links from the Members dropdown in any site header. The Members link opens the directory at the top. |
| [Research](site/research.html) | Learn how carbon cages affect bonding and how spin and charge transport relate to molecular devices. Follow the links to two studies. |
| [Publications](site/publications.html) | Read 26 selected publications on one page, grouped by year. Use the year links to jump to a section. Each article links to its DOI. Figures marked “Placeholder” are temporary illustrations. |
| [Photos](site/photos.html) | View group photographs from the graduation celebrations and a conference. Select any photo for a larger view. Use the arrows to browse and Escape to close. |
| [Contact](site/contact.html) | Email or call the principal investigator, visit his university profile or copy the postal address. |
| [News](site/news.html) | Read short research and group updates. Each item links to the relevant paper or photograph. |

## 2. Design and sources

The [Nanjing University example](https://hysz.nju.edu.cn/zcq/main.htm) inspired the two-column home page. The [Jensen group](https://jensenlab.mit.edu/) informed the left-aligned menu and slideshow. The members page follows the [Li group’s](https://www.chem.pku.edu.cn/ligroup/Members/index.htm) single-page directory. The publications page places a figure beside each citation as in the [Huang group’s list](https://www.chem.pku.edu.cn/wlhuang/publications/index.htm).

The navigation uses red `#C5171E` sampled from the supplied 110th anniversary graphic. The headings, active links and footer use darker reds. See [style.css](site/assets/style.css) for the palette. The desktop layout is limited to 1170 pixels. The columns stack at 820 pixels and the menu collapses at 680 pixels. All seven HTML files contain the same Members dropdown. Keep the links consistent when adding a category.

The [group symbol](site/assets/images/mark.svg) is an original drawing of a carbon cage with a gold atom. It is an informal group graphic. The [research illustration](site/assets/images/cage.webp) is a conceptual model. Neither is an official university emblem or a measured structure. Photos, appointments and contact details from the reference site are excluded.

| Source | Use and limits |
| --- | --- |
| [Group introduction](docs/研究方向-课题组简介.docx) | Research descriptions and the media coverage of the cerium–carbon study. The source charts contain Chinese text, so the English site presents the findings in English prose. |
| [Prof. Chen’s CV](docs/谌宁-个人简历%202025（大老板）.docx) and [university profile](https://chemistry.suda.edu.cn/31/46/c31984a405830/page.htm) | Portrait, education, research topics and publications. The university profile confirms the email chenning@suda.edu.cn and phone +86 512 6588 3117. The CV has a duplicated segment in the email domain. |
| [Yang-Rong Yao](https://chemistry.suda.edu.cn/fb/21/c31984a654113/page.htm), [Tan-Hao Shi](https://chemistry.suda.edu.cn/aa/c6/c31984a699078/page.htm), [Wei Yang](https://chemistry.suda.edu.cn/bf/ec/c31984a704492/page.htm) | Names, research interests, photos and academic titles. The original saved pages are in the private source directory. |
| [Group photo archive](docs/课题组网站.zip) | Four group photos from the supplied files. The individual portrait at Xishan was left out. Confirm consent, event captions and dates before public release. |
| [Crossref](https://www.crossref.org/) and publication records | Journal details and DOIs. The newest paper is listed by its December 2026 online publication date. Add final volume and page details when available. |

The student and postdoctoral directories have no confirmed public names yet. These sections give prospective visitors a way to contact the group. Collaborators are identified by published co-authorship. News summaries are editorial drafts based on the supplied photos and publications. The dates of the graduation and conference items reflect the available file information.

## 3. Architecture and deployment

All seven documents contain their own content, masthead, navigation and footer. They use [one shared stylesheet](site/assets/style.css), [one deferred script](site/assets/main.js) and relative URLs. No server-side code, build tools, framework, data requests or package installation are needed.

```text
suda-fullerene-lab/
├── README.md
├── HANDOFF.md               Local handover and figure replacement notes
├── docs/                    Local sources, kept outside the published site
├── preview-desktop.jpg
├── preview-mobile.jpg
├── suda-fullerene-site.zip  Snapshot of the release
└── site/                    Public web root
    ├── index.html
    ├── members.html
    ├── research.html
    ├── publications.html
    ├── photos.html
    ├── contact.html
    ├── news.html
    └── assets/
        ├── images/
        ├── style.css
        └── main.js
```

1. Open `site/index.html` in a current browser to preview the site. External academic links and email actions depend on connectivity and installed applications.
2. Check whether the university host accepts custom HTML, CSS, JS, SVG and WebP files. On a template-only campus CMS, transfer the content to its supported page templates.
3. Publish the contents of `site/` or extract the release archive into the desired web directory. Keep the HTML pages and `assets/` at the same level. Use `index.html` as the directory index.
4. Keep the project root, private CV, source documents, original photographs and earlier project backups off the public server. Preserve a copy of the previous release for rollback.
5. Test from the actual university URL over HTTPS. A successful local test does not establish that the university has granted hosting or publishing access.

## 4. Updating content

| Change | Edit | Verify |
| --- | --- | --- |
| Add news | Add an `article` in `news.html` with a unique ID. Update the five featured headlines in `index.html`. | Check the date, headline, link to the archive item and onward link to the paper or photo. |
| Add a paper | Insert an `li` in the correct year on `publications.html`. For a new year, add a year link and a matching section ID. | Compare the title, first authors, year and DOI against the journal record. Preserve existing IDs used by other pages. |
| Replace a paper figure | Find the paper by DOI in `publications.html`. Use a separate, approved image in `assets/images/` and give it descriptive alt text. Remove its `data-placeholder` attribute and placeholder caption. | The four temporary SVG files are shared. Replacing one file would change many papers. Search for `data-placeholder` to find outstanding figures. |
| Add a person | In `members.html`, replace the relevant roster notice with approved profiles. Use `postdocs`, `phd`, `masters` and `undergraduates` for the student and postdoctoral sections. | Confirm the spelling, current affiliation and permission to publish the photo. Test the category link and browser Back button. |
| Change a research topic | Edit `research.html` and the introduction in `index.html` if needed. | Link to the corresponding publication ID. Supply English captions and alternative text for new figures. |
| Add a group photo | Export a web copy without location metadata. Copy a `.photo` entry in `photos.html`. To feature it on Home, add a matching `.slide` link in `index.html`. | Inspect the crop on desktop and mobile. Keep only the first slide initially visible. The navigation dots are generated automatically. |
| Change contact details | Update `index.html`, `contact.html`, `members.html` and any affected footers. | Check displayed values and the targets of all email and telephone links. |

After editing, replace the release ZIP with an archive of the public files. Avoid leaving obsolete raw images in a deployment folder. Update both preview images whenever the home page changes.

## 5. Release checks

- Replace or remove all figures marked `Placeholder` before public release. The four concept illustrations are not scientific figures from the papers.
- Confirm photo permissions, member categories, academic affiliations and the news wording.
- Open each main link locally and from a nested test directory. Check for missing resources, horizontal scrolling and broken fragment links.
- Verify that the slideshow advances every 5 seconds with a 1.2-second crossfade, and pauses on hover or with the Pause button. It respects reduced motion and stops while the page is hidden.
- Confirm that year links leave every paper visible and both keyboard and pointer controls work in the gallery.
- With JavaScript disabled, the navigation, category contents, papers and photo links remain accessible. The address stays readable if the clipboard is unavailable.
- Verify the release archive contains the seven pages and only their public assets.
