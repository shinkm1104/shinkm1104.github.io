## 새 문서 항목 추가 방법

Docusaurus에서 새로운 문서 항목을 추가할 때는 보통 세 곳을 수정한다.

### 1. `docs/`

실제 문서 파일을 생성하고 내용을 작성하는 위치이다.  
문서 카테고리별로 폴더를 나누고, 각 문서는 `.md` 파일로 작성한다.

예시:

```text
docs/
├── coding-test/
├── learning-notes/
├── projects/
└── blog-management/
```

새 문서를 추가하려면 원하는 위치에 `.md` 파일을 생성한다.

```text
docs/blog-management/docusaurus/add-docs-guide.md
```

---

### 2. `sidebars.js`

상단탭으로 특정 문서 영역에 들어갔을 때, 왼쪽에 표시되는 사이드바를 관리하는 파일이다.  
새 문서를 만들었더라도 `sidebars.js`에 등록하지 않으면 왼쪽 메뉴에 표시되지 않을 수 있다.

예시:

```js
{
  type: 'category',
  label: '블로그관리',
  link: {
    type: 'doc',
    id: 'blog-management/intro',
  },
  items: [
    'blog-management/docusaurus/add-docs-guide',
    'blog-management/docusaurus/docusaurus-commands',
  ],
}
```

문서 경로를 등록할 때는 `.md` 확장자를 쓰지 않는다.

```text
올바른 예시:
blog-management/docusaurus/add-docs-guide

잘못된 예시:
blog-management/docusaurus/add-docs-guide.md
```

또한, 개발 서버를 재시작 하기 전까지는 반영이 안 되는 경우도 있다..
따라서 `sidebars.js`를 수정한 경우에는 **npm start**하는 것이 안전하다.

---

### 3. `docusaurus.config.js`

사이트 전체 설정을 관리하는 파일이다.  
**상단탭, 사이트 제목, footer, GitHub 링크, 배포 URL 등을 수정**할 때 사용한다.

상단탭은 `navbar.items`에서 관리한다.

예시:

```js
navbar: {
  title: 'Kyoungmin Archive',
  items: [
    {
      to: '/docs/coding-test',
      label: '코딩테스트',
      position: 'left',
    },
    {
      to: '/docs/learning-notes',
      label: '학습노트',
      position: 'left',
    },
    {
      to: '/docs/projects',
      label: '프로젝트',
      position: 'left',
    },
    {
      to: '/docs/blog-management',
      label: '블로그관리',
      position: 'left',
    },
    {
      href: 'https://github.com/shinkm1104',
      label: 'GitHub',
      position: 'right',
    },
  ],
}
```

footer에 같은 메뉴를 넣고 싶다면 `footer.links`도 함께 수정한다.

---

## 새 문서 추가 예시

예를 들어 `블로그관리 > Docusaurus` 아래에 `GitHub Pages 배포 방법` 문서를 추가한다고 하면 다음 순서로 진행한다.

### 1. 문서 파일 생성

```bash
mkdir -p docs/blog-management/docusaurus
touch docs/blog-management/docusaurus/github-pages-deploy.md
```

문서 내용 작성:

```md
---
title: GitHub Pages 배포 방법
sidebar_label: GitHub Pages 배포
---

# GitHub Pages 배포 방법

Docusaurus 블로그를 GitHub Pages에 배포하는 방법을 정리한다.
```

### 2. `sidebars.js`에 문서 등록

```js
{
  type: 'category',
  label: '블로그관리',
  link: {
    type: 'doc',
    id: 'blog-management/intro',
  },
  items: [
    'blog-management/docusaurus/add-docs-guide',
    'blog-management/docusaurus/docusaurus-commands',
    'blog-management/docusaurus/github-pages-deploy',
  ],
}
```

### 3. 로컬에서 확인

`sidebars.js`를 수정한 경우에는 개발 서버를 재시작하는 것이 안전하다.

```bash
# 실행 중인 npm start 종료
Ctrl + C

# 다시 실행
npm start
```

브라우저에서 확인:

```text
http://localhost:3000/docs/blog-management
```

### 4. 배포 전 빌드 확인

```bash
npm run build
```

에러가 없으면 GitHub에 반영한다.

```bash
git add -A # git add .
git commit -m "Add GitHub Pages deployment guide"
git push
```

---

## 정리

문서 내용은 `docs/`에서 작성한다.  
왼쪽 사이드바는 `sidebars.js`에서 관리한다.  
상단탭과 footer는 `docusaurus.config.js`에서 관리한다.

일반 문서 내용만 수정할 때는 `npm start`가 자동 반영되는 경우가 많다.  
하지만 `sidebars.js`나 `docusaurus.config.js`처럼 구조와 설정을 수정한 경우에는 `npm start`를 재시작하는 것이 안전하다.