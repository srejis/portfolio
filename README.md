# 포트폴리오

Astro와 CSS로 만든 정적 포트폴리오입니다. 사례를 Markdown 또는 MDX로 작성합니다. GitHub Free의 공개 저장소에서 GitHub Actions와 GitHub Pages로 배포합니다. 월 유지비는 0원이며, 별도의 서버나 데이터베이스가 필요하지 않습니다.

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
  components/               홈·내비게이션·사례·문서용 UI
  content.config.ts         Markdown/MDX 사례 스키마와 초안 처리
  content/cases/            사례 원본과 개발용 초안
  content/development/      개발용 초안의 도식
  data/                     영역·역량 정의와 프로필 설정
  layouts/                  공통, 영역 목록, 사례 상세, 기존 페이지 레이아웃
  lib/                      내부 경로와 사례 조회 함수
  pages/index.astro         홈
  pages/[category]/         영역 목록과 사례 상세 경로
  pages/about.md            기존 소개
  pages/projects.mdx        기존 프로젝트
  styles/global.css         디자인 토큰, 반응형, 인쇄 스타일
```

## 로컬 실행과 빌드

프로젝트 루트에서 PowerShell로 실행합니다.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 ci
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run dev
```

기본 개발 주소는 `http://localhost:4321/`입니다. 개발 서버는 `Ctrl+C`로 종료합니다. 배포용 HTML과 CSS를 검증하려면 빌드한 뒤 미리보기 서버를 실행합니다.

개발 서버에서 [Markdown 예시](http://localhost:4321/business/development-markdown/)와 [MDX 예시](http://localhost:4321/backend/development-mdx/)를 확인할 수 있습니다. 두 문서는 레이아웃 확인용 초안입니다.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run build
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run preview
```

`dist/`에 생성된 결과를 터미널에 표시된 미리보기 주소에서 확인합니다.

GitHub Pages와 동일한 하위 경로에서 확인하려면 별도의 PowerShell 창에서 다음 명령을 실행합니다. 이 창을 닫으면 설정이 사라집니다.

```powershell
$env:PAGES_ORIGIN = 'https://srejis.github.io'
$env:PAGES_BASE_PATH = '/portfolio'
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run build
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\npm-local.ps1 run preview
```

기본 미리보기 주소는 `http://localhost:4321/portfolio/`입니다. Markdown/MDX 초안을 같은 하위 경로에서 보려면 이 창에서 `run preview` 대신 `run dev`를 사용합니다.

## 콘텐츠 작성

1. 프로필, 역할 소개, 경력, 연락처 링크는 `src/data/profile.ts`의 `profile`에 입력합니다. 이력과 연락처가 모두 비어 있으면 정적 사이트에서 해당 섹션과 메뉴를 숨깁니다. 영역 소개와 역량 이름은 `src/data/domains.ts`에서 관리합니다.
2. 사례별로 `src/content/cases/`에 `.md` 또는 `.mdx` 파일을 추가합니다. 필수 항목은 `title`, `category`, `slug`입니다. 같은 영역의 슬러그는 중복할 수 없습니다. 영역 값은 `business`, `backend`, `agents`, `research` 중 하나이며, 상세 경로는 `/{category}/{slug}/`입니다.

   ```markdown
   ---
   title: "[초안] 사례 제목"
   category: backend
   slug: case-slug
   competencies: [design, evaluation]
   draft: true
   ---

   ## 개요

   확인한 내용을 작성합니다.

   ## 검증

   검증 방법과 근거를 작성합니다.
   ```

3. 공통 작성 순서는 **개요 → 문제 → 분석 → 판단 → 설계 → 실행 → 검증 → 성과 → 회고**입니다. 본문을 `##` 제목부터 시작하고 영역별 세부 항목을 `###` 또는 `####`로 작성합니다. 목차는 본문의 제목으로 생성되므로 미작성 항목은 제목과 함께 생략합니다.
4. 필요한 경우 `summary`, `problem`, `contribution`, `outcome`, `role`, `period`, `status`, `stack`, `competencies`, `evidence`, `relatedCases`를 추가합니다. 빈 항목은 생략합니다. `evidence`는 `label`과 `href`를 가진 목록이고, `relatedCases`는 `backend/case-slug` 형식의 목록입니다. 연결 대상은 현재 빌드에서 접근 가능한 사례여야 표시됩니다.
5. `draft`의 기본값은 `true`입니다. 검토할 때는 `run dev`를 사용하고, 공개할 문서에만 `draft: false`를 지정합니다. 초안, 초안 링크, 초안에서만 가져오는 이미지는 정적 빌드에서 제외됩니다. 검토 중인 이미지는 `public/` 대신 문서에서 상대 경로로 가져올 수 있는 `src/`에 둡니다.

사례의 내부 링크는 실제 페이지의 상대 URL을 사용합니다. MDX에서는 `src/lib/paths.ts`의 `sitePath()`로 사이트 기준 링크를 만들 수도 있습니다. `evidence.href`와 `EvidenceBlock`의 `href`에 `/about/`처럼 루트 기준 경로를 입력하면 배포 base가 적용됩니다. 이미지는 문서에서 소스 파일을 상대 경로로 참조하고 대체 텍스트를 작성합니다.

`development-mdx.mdx`에 `DecisionBlock`, `EvidenceBlock`, `MetricBlock`, `Diagram` 사용 예시가 있습니다. 실제 사례의 `MetricBlock`에는 확인한 값과 측정 근거를 함께 입력합니다. 사례 페이지를 브라우저에서 인쇄할 때 A4를 선택하면 사이트 메뉴와 화면용 목차가 숨겨지고 표, 코드, 그림과 외부 링크 주소가 본문에 남습니다.

## GitHub Pages 배포

[공개 사이트](https://srejis.github.io/portfolio/) · [배포 실행 내역](https://github.com/srejis/portfolio/actions/workflows/pages.yml)

1. GitHub 공개 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
2. 변경을 커밋하고 `main`에 push합니다. **Actions → Deploy to GitHub Pages**에서 수동 실행도 할 수 있습니다.
3. 워크플로가 `npm ci`로 설치하고, 저장소의 Pages 주소와 경로를 Astro에 전달해 정적 빌드합니다. 생성된 `dist/`를 Pages에 게시합니다.
4. 실행 내역에서 `build`와 `deploy` 성공을 확인합니다. 배포 주소에서 홈, 네 영역, 작성된 사례와 메뉴를 확인합니다.

[GitHub Pages 워크플로 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 유지보수

- 기존 소개와 프로젝트 문서는 `src/pages/`에서 수정합니다. 사례 작성에는 Astro 콘텐츠 컬렉션을 사용합니다. [Astro 콘텐츠 컬렉션 문서](https://docs.astro.build/en/guides/content-collections/)
- 의존성을 업데이트할 때는 프로젝트 전용 npm을 사용하고 `package.json`과 `package-lock.json`을 함께 커밋합니다. Node.js 버전을 바꿀 때는 Astro의 요구 버전을 확인한 뒤 `.node-version`과 `package.json`의 `engines.node` 값을 함께 갱신합니다.
- 배포 오류가 나면 **Actions**에서 실패한 단계의 로그를 확인합니다. 빌드 오류는 로컬에서 `ci`와 `run build`로 재현하고, 배포 오류는 **Settings → Pages**의 소스가 **GitHub Actions**인지 확인합니다. 수정 후 `main`에 push하고 새 실행 결과를 확인합니다.
- 배포를 되돌릴 때는 문제가 생긴 커밋을 `git revert`한 뒤 `main`에 push합니다. 이전 내용이 새 워크플로 실행을 통해 배포됩니다.
