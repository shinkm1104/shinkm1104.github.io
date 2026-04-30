## 배포 관련 명령어

현재 블로그는 `main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드하고 GitHub Pages에 배포하는 구조입니다.

### 1. 배포 전 로컬 서버 확인(미리보기용)

```bash
npm start
```

개발 서버를 실행합니다.

```text
http://localhost:3000
```

수정한 내용이 로컬에서 정상적으로 보이는지 확인합니다.

- 로컬 확인용
- 파일 저장하면 거의 바로 반영됨
- 개발 중 켜두기 용이함

### 2. 배포 전 빌드 확인

```bash
npm run build
```

Docusaurus 프로젝트를 실제 배포 가능한 정적 파일로 빌드합니다.  
이 명령이 성공해야 GitHub Actions에서도 정상적으로 배포될 가능성이 높습니다.

빌드 결과물은 아래 폴더에 생성됩니다.

```text
build/
```

Docusaurus 공식 문서에서도 GitHub Pages 배포 전 정적 사이트 빌드 과정을 거친다고 설명합니다.

### 3. 빌드 결과 로컬 확인

```bash
npm run serve
```

`npm run build`로 생성된 `build/` 폴더를 기준으로 로컬에서 배포 결과물을 확인합니다.

```text
http://localhost:3000
```

`npm start`는 개발 서버이고, `npm run serve`는 빌드된 결과물을 확인하는 용도입니다.

### 4. 변경사항 확인

```bash
git status
```

수정된 파일, 새로 추가된 파일, 삭제된 파일을 확인합니다.

### 5. 변경사항 스테이징

```bash
git add -A
```

추가, 수정, 삭제된 모든 파일을 커밋 대상으로 올립니다.

### 6. 커밋 생성

```bash
git commit -m "Update blog content"
```

작업 내용을 커밋합니다.  
커밋 메시지는 가능하면 작업 내용을 짧게 드러내는 방식으로 작성합니다.

예시:

```bash
git commit -m "Add Docusaurus deployment commands"
git commit -m "Update coding test sidebar"
git commit -m "Fix broken links"
```

### 7. GitHub에 push하여 자동 배포

```bash
git push
```

`main` 브랜치에 push하면 GitHub Actions가 자동으로 실행됩니다.

자동 배포 흐름은 다음과 같습니다.

```text
git push
→ GitHub Actions 실행
→ npm ci
→ npm run build
→ build/ 결과물 업로드
→ GitHub Pages 배포
→ 실제 URL 반영
```

GitHub Pages는 GitHub Actions workflow를 통해 사이트를 게시할 수 있습니다.

## 배포 후 확인 명령어

### 1. GitHub 원격 저장소 확인

```bash
git remote -v
```

정상 예시:

```text
origin  https://github.com/shinkm1104/shinkm1104.github.io.git (fetch)
origin  https://github.com/shinkm1104/shinkm1104.github.io.git (push)
```

### 2. 현재 브랜치 확인

```bash
git branch
```

정상적으로는 `main` 브랜치에 있어야 합니다.

```text
* main
```

### 3. 최근 커밋 확인

```bash
git log --oneline -5
```

최근 커밋 5개를 확인합니다.

### 4. GitHub Actions 실행 상태 확인

GitHub CLI가 설치되어 있다면 아래 명령어로 최근 Actions 상태를 확인할 수 있습니다.

```bash
gh run list
```

가장 최근 workflow 하나만 자세히 보려면:

```bash
gh run view
```

실시간 로그를 보고 싶으면:

```bash
gh run watch
```

특정 workflow 실행이 실패했을 때 로그를 확인하려면:

```bash
gh run view --log
```

GitHub CLI를 쓰지 않는다면 브라우저에서 확인합니다.

```text
GitHub 저장소
→ Actions 탭
→ Deploy Docusaurus to GitHub Pages
→ 초록 체크 확인
```

### 5. 실제 배포 URL 확인

현재 저장소가 `shinkm1104.github.io`이므로 실제 배포 주소는 다음과 같습니다.

```text
https://shinkm1104.github.io/
```

브라우저에서 직접 접속해 확인합니다.

### 6. 터미널에서 실제 URL 응답 확인

브라우저를 열지 않고 터미널에서 응답 상태만 확인하려면:

```bash
curl -I https://shinkm1104.github.io/
```

정상이라면 대략 아래와 같이 `200` 응답이 나옵니다.

```text
HTTP/2 200
```

만약 아직 배포가 반영되지 않았다면 `404`가 나올 수 있습니다.

```text
HTTP/2 404
```

이 경우 GitHub Actions가 아직 진행 중이거나, GitHub Pages 반영에 시간이 걸리는 상황일 수 있습니다.

### 7. 특정 문서 URL 확인

예를 들어 코딩테스트 문서가 정상 배포됐는지 확인하려면:

```bash
curl -I https://shinkm1104.github.io/docs/coding-test
```

학습노트:

```bash
curl -I https://shinkm1104.github.io/docs/learning-notes
```

프로젝트:

```bash
curl -I https://shinkm1104.github.io/docs/projects
```

블로그 운영:

```bash
curl -I https://shinkm1104.github.io/docs/blog-management
```

## 자주 쓰는 전체 배포 흐름

일반적으로 아래 순서만 기억하면 됩니다.

```bash
npm run build
git status
git add -A
git commit -m "Update blog content"
git push
```

배포 상태 확인:

```bash
gh run list
gh run watch
curl -I https://shinkm1104.github.io/
```

## 상황별 명령어 요약

| 상황 | 명령어 |
|---|---|
| 개발 서버 실행 | `npm start` |
| 배포 전 빌드 확인 | `npm run build` |
| 빌드 결과 로컬 확인 | `npm run serve` |
| 변경 파일 확인 | `git status` |
| 전체 파일 스테이징 | `git add -A` |
| 커밋 생성 | `git commit -m "message"` |
| GitHub에 push | `git push` |
| Actions 목록 확인 | `gh run list` |
| Actions 로그 확인 | `gh run view --log` |
| Actions 완료까지 대기 | `gh run watch` |
| 실제 URL 응답 확인 | `curl -I https://shinkm1104.github.io/` |

## 주의할 점

`npm start`는 배포가 아닙니다.  
로컬에서 미리보기만 하는 개발 서버입니다.

실제 배포는 아래 흐름으로 진행됩니다.

```text
git push
→ GitHub Actions
→ GitHub Pages
→ https://shinkm1104.github.io/
```

따라서 글을 수정한 뒤 실제 URL에 반영하려면 반드시 `git push`까지 진행해야 합니다.