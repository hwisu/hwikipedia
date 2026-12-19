# hwikipedia

`https://wiki.h4o.kim` 에 서빙되는 개인 위키입니다. 매일 알게 되는 내용을 잊지 않게 정리하고 관련 키워드끼리 연결해 둡니다.

외부 npm 패키지 의존성이 없는 순수 Node.js(v20+) 정적 사이트 생성기로 동작해 빠르고 오래 유지보수하기 좋습니다.

---

## 주요 기능

- **양방향 `[[위키링크]]` & 문맥 역링크**: `[[키워드]]`, `[[키워드|표시텍스트]]` 문법으로 제목·슬러그·별칭을 자동 연결하며, 각 문서 하단에 언급된 실제 문장 발췌와 함께 역링크를 표시합니다.
- **미작성 씨앗 키워드**: 아직 문서가 없는 `[[미작성 키워드]]` 는 점선 링크로 표시되며, 클릭 시 언급된 문서 목록과 함께 AI 추가 요청 프롬프트를 원클릭으로 복사할 수 있습니다.
- **인터랙티브 지식 그래프**: 각 문서 옆의 로컬 연결 그래프(1~2촌)와 `/graph/` 전체 지식 그래프 탐색기(분야 필터, 씨앗 토글, 노드 검색 포커스, 드래그·줌)를 제공합니다.
- **기억 인출 편의 기능**: `Cmd+K` (`/`) 즉시 한글 전문 검색, `[[위키링크]]` 호버 요약 미리보기, `🎲 기억 꺼내기` 무작위 문서 이동, 나무위키식 자동 번호 목차(`1.`, `2.1.`), 6종 콜아웃, 다크/라이트 테마를 지원합니다.

---

## 로컬 실행 명령어

외부 패키지 설치(`npm install`) 없이 Node.js 20+ 만 있으면 바로 동작합니다.

```bash
# 로컬 개발 서버 (http://127.0.0.1:4321, 파일 저장 시 자동 리빌드·새로고침)
npm run dev

# 정적 사이트 프로덕션 빌드 (dist/ 생성)
npm run build

# 빌드 결과물 프리뷰 서버
npm run preview

# 현재 등록된 문서·별칭·미작성 씨앗 키워드 조회
npm run wiki:list

# frontmatter, 별칭 충돌, 고립 문서 무결성 검사
npm run wiki:check

# 파서 및 링크 엔진 단위 테스트
npm test
```

---

## 본문에 그림 넣기

이미지를 `public/images/wiki/`에 저장하고 본문에 한 줄로 넣습니다. 파일명은 영문 소문자와 숫자를 하이픈으로 연결해 짓고, 확장자는 `.webp`, `.png`, `.jpg`, `.jpeg` 중에서 고릅니다.

```markdown
![푸른 우산 사이에 주황 우산이 하나 보이는 거리](/images/wiki/accent-color.webp "주황 우산을 주변과 같은 색으로 바꾸면 어디가 먼저 눈에 들어올까?")
```

대괄호에는 그림을 볼 수 없는 독자에게 필요한 정보를 적습니다. 큰따옴표 안의 설명은 그림 아래에 표시되며 생략해도 됩니다. `npm run wiki:check`와 빌드에서 대체 텍스트가 비었거나 파일 경로가 잘못된 경우 해당 문서를 알려 줍니다.

사진과 자료 도판에는 독자가 주목할 부분과 저작자, 이용 조건을 적고 참고 자료에서 원본과 라이선스로 연결합니다. Google Flow 삽화는 설명에 `Google Flow 생성 이미지`라고 표시합니다. 문서 목록에서 사진·도판과 삽화를 따로 찾을 수 있습니다.

## 본문에 실험과 계산 넣기

독자가 바꿔 볼 조건을 한 문장으로 짚고 빈 줄을 둔 뒤 등록된 실험 이름을 한 줄에 적습니다.

```markdown
목표점을 어깨 쪽으로 옮기다 보면 오히려 손이 닿지 않는 곳이 나온다.

:::lab inverse
```

시간 순서가 중요한 부분은 문단 사이에 `:::motion reservation`처럼 한 줄을 넣습니다. `src/client/motion/`에 등록된 장면만 쓸 수 있습니다. 정수 단계마다 그림과 설명이 맞물리도록 만들고 중간 그림은 진행 위치만으로 그립니다. 첫 그림과 모든 단계의 설명은 정적 HTML에 남습니다. 재생 버튼을 눌러야 움직이고, 동작 줄이기를 설정하면 단계별 정지 화면으로 재생됩니다.

모션 그래픽은 `/docs/?feature=motion`, 실험은 `/docs/?feature=lab`, 사진·도판은 `/docs/?feature=photo`, 삽화는 `/docs/?feature=illustration`에서 모아 볼 수 있습니다.

실험 이름은 `node --input-type=module -e "import {labs} from './src/client/labs/index.js'; console.log(Object.keys(labs))"`로 확인합니다. 새 실험은 `src/client/labs/`의 해당 분야 모듈에 계산식과 입력 범위, 단위, 가정, 기본값을 함께 등록합니다. 빌드할 때 기본 결과를 그리므로 초기 화면은 난수 없이 재현할 수 있어야 합니다. 본문의 수치 예시와 경계값은 `tests/labs.test.mjs`에서 검산합니다.

---

## AI로 새 키워드 추가하기

이 저장소에는 `AGENTS.md` 규칙과 `.agents/skills/wiki-writer/SKILL.md` 스킬이 내장되어 있습니다.
이 폴더를 연 상태에서 Antigravity 같은 AI 에이전트에게 아래처럼 편하게 요청하면 됩니다.

- `"볼로냐 라가치상" 위키 문서 추가해줘`
- `방금 읽은 '프랑크푸르트 도서전' 개념 정리해서 위키에 넣어줘. 볼로냐 도서전이랑 비교해서.`
- `미작성 씨앗 키워드 중에 '한스 크리스티안 안데르센상' 문서 채워줘`

AI가 자동으로 기존 문서 목록을 확인하고, 정제된 캐주얼 문체로 `content/wiki/<slug>.md` 를 작성한 뒤 기존 연관 문서와 양방향 링크를 엮고 `npm run wiki:check && npm run build` 검증까지 마칩니다.

---

## `wiki.h4o.kim` 배포 안내

### 방법 1: GitHub Pages (권장 — 자동화 워크플로우 포함)

1. 이 저장소를 GitHub에 푸시합니다 (`main` 브랜치).
2. GitHub 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 선택합니다.
3. DNS 설정(`h4o.kim`)에 아래 레코드를 추가합니다:
   - Type: `CNAME`
   - Name: `wiki`
   - Target: `<your-github-username>.github.io`
4. `public/CNAME` 에 `wiki.h4o.kim` 이 이미 포함되어 있으므로 푸시 즉시 자동 배포됩니다.

### 방법 2: Cloudflare Pages / Vercel

- **Build command**: `npm run build`
- **Output directory**: `dist`
- 프로젝트 설정에서 커스텀 도메인 `wiki.h4o.kim` 을 연결하면 끝입니다.
