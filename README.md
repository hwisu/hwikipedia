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
