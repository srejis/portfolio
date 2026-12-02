# 포트폴리오

Astro와 CSS로 만든 정적 포트폴리오입니다. 소개는 Markdown, 프로젝트는 MDX로 작성합니다. GitHub Free의 공개 저장소에서 GitHub Actions와 GitHub Pages로 배포합니다. 월 유지비는 0원이며, 별도의 서버나 데이터베이스가 필요하지 않습니다.

## 개발 환경

- Windows PowerShell과 Git을 사용합니다.
- Astro 7.4.14와 공식 MDX 통합 8.1.6을 사용합니다.
- Astro의 최소 요구 버전은 Node.js 22.23.4입니다. 이 프로젝트는 Windows 로컬 실행과 GitHub Actions에서 모두 `.node-version`의 Node.js 24.23.0을 사용합니다. 이 배포본에 포함된 npm 버전은 11.21.3입니다. [Astro 설치 문서](https://docs.astro.build/en/install-and-setup/#prerequisites)
- PowerShell 실행 스크립트는 Windows x64와 ARM64에서 Node.js 공식 ZIP을 내려받고 공식 SHA-256 값과 대조한 뒤 `.tools/`에 압축을 풉니다. npm 캐시도 `.tools/`에 저장합니다. `-ExecutionPolicy Bypass`는 명령을 실행하는 PowerShell 프로세스에만 적용됩니다. [Node.js 릴리스 자료](https://nodejs.org/dist/v24.23.0/)

## 디렉터리 구조

```text
.github/workflows/pages.yml  GitHub Pages 배포
.node-version               로컬 및 CI의 Node.js 버전
astro.config.mjs            정적 빌드, MDX, Pages 경로 설정
package-lock.json           의존성 잠금 파일
scripts/npm-local.ps1       Windows 프로젝트 전용 npm 실행
src/
  layouts/SiteLayout.astro  공통 HTML과 메뉴
  pages/index.astro         홈
  pages/about.md            소개
  pages/projects.mdx        프로젝트
  styles/global.css         공통 스타일
```

## 로컬 실행과 빌드

프로젝트 루트에서 PowerShell로 실행합니다.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 ci
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run dev
```

기본 개발 주소는 `http://localhost:4321/`입니다. 개발 서버는 `Ctrl+C`로 종료합니다. 배포용 HTML과 CSS를 검증하려면 빌드한 뒤 미리보기 서버를 실행합니다.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run build
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run preview
```

`dist/`에 생성된 결과를 터미널에 표시된 미리보기 주소에서 확인합니다.

## GitHub Pages 배포

[공개 사이트](https://srejis.github.io/portfolio/) · [배포 실행 내역](https://github.com/srejis/portfolio/actions/workflows/pages.yml)

1. GitHub 공개 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
2. 변경을 커밋하고 `main`에 push합니다. **Actions → Deploy to GitHub Pages**에서 수동 실행도 할 수 있습니다.
3. 워크플로가 `npm ci`로 설치하고, 저장소의 Pages 주소와 경로를 Astro에 전달해 정적 빌드합니다. 생성된 `dist/`를 Pages에 게시합니다.
4. 실행 내역에서 `build`와 `deploy` 성공을 확인합니다. 배포 주소에서 홈, 소개, 프로젝트 페이지와 메뉴를 확인합니다.

[GitHub Pages 워크플로 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 유지보수

- 소개와 프로젝트는 `src/pages/`의 Markdown 및 MDX 파일을 수정합니다. 새 페이지를 메뉴에 추가하려면 `src/layouts/SiteLayout.astro`도 수정합니다. [Astro MDX 문서](https://docs.astro.build/en/guides/integrations-guide/mdx/)
- 의존성을 업데이트할 때는 프로젝트 전용 npm을 사용하고 `package.json`과 `package-lock.json`을 함께 커밋합니다. Node.js 버전을 바꿀 때는 Astro의 요구 버전을 확인한 뒤 `.node-version`과 `package.json`의 `engines.node` 값을 함께 갱신합니다.
- 배포 오류가 나면 **Actions**에서 실패한 단계의 로그를 확인합니다. 빌드 오류는 로컬에서 `ci`와 `run build`로 재현하고, 배포 오류는 **Settings → Pages**의 소스가 **GitHub Actions**인지 확인합니다. 수정 후 `main`에 push하고 새 실행 결과를 확인합니다.
- 배포를 되돌릴 때는 문제가 생긴 커밋을 `git revert`한 뒤 `main`에 push합니다. 이전 내용이 새 워크플로 실행을 통해 배포됩니다.
