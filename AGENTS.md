# AGENTS.md — 꺾은선 몬스터: 먹구름 섬의 비밀

초등 4학년 2학기 「꺾은선그래프」 단원용 학습 게임입니다. 학생들이 태블릿(1인 1대)으로 GitHub Pages에서 실행합니다.
이 파일은 이 저장소를 고치는 AI(GPT/Codex, Claude 등)를 위한 안내입니다.

## 꼭 지켜 주세요
- **실제 포켓몬(닌텐도·게임프리크) 이미지·이름·음악을 절대 쓰지 마세요.** 직접 그린 그림(코드로 그리는 픽셀)이나 `assets/`의 CC0 이미지만 씁니다.
- 게임 안 글은 초등 4학년이 읽기 쉬운 **친근한 해요체/반말 대사**로 씁니다. 밝고 무섭지 않게 써 주세요.
- 수학 내용은 교과서 흐름(꺾은선그래프 알아보기 → 변화 읽기·예상 → 물결선·알맞은 그래프 → 그리기)을 벗어나지 않게 합니다.
- 빌드 도구가 없습니다. **`index.html` 한 파일**에 HTML·CSS·JS가 모두 들어 있습니다. 외부 라이브러리를 추가하지 마세요.

## 파일
- `index.html` — 게임 전체
- `sw.js` — 오프라인용 서비스 워커. index.html은 항상 네트워크를 먼저 확인하므로 **index.html만 고칠 때는 sw.js를 바꿀 필요가 없습니다.** `assets/` 이미지를 바꾸거나 추가했을 때만 `CACHE` 값(`weather-v1-01` → `weather-v1-02`)을 올려 주세요.
- `assets/` — 타일·건물·캐릭터 이미지(CC0 기반), `licenses/` — 라이선스

## index.html 안에서 자주 고치는 곳 (검색어)
| 무엇 | 검색어 |
|---|---|
| 섬 지도(글자 지도, 44×36) | `const TOWN=[` |
| 구역 이름·구역 판정 | `const ZNAME=`, `const zoneAt=` |
| 관측소 4곳(연구원 대사, 자료 설정) | `const STN={` |
| 그래프 공방 문제 순서 | `const WS={` (만드는 함수: `wsAxis`, `wsStep`, `wsWave`, `wsPlot`, `wsConnect`, `wsTitle` …) |
| 일반 문제 은행(단계 1~5) | `const QBANK={` |
| 꺾은선 드래곤 문제 | `function dragonProblem` |
| 문지기·트레이너·드래곤 대사 | `const TRAINERS=[` |
| 몬스터 목록·모양 | `const SPECIES=[`, `const GEO={` |
| 안내판 글 | `function signText` |
| 그래프 선생님 해랑 설명 | `const TUTOR_TOPICS=[` |
| 미션 결과가 지도에 보이는 효과 | `function drawMissionFx` |
| 네 정령(전설, 정령의 돌) | `const SPIRIT_ID`, `async function spiritTalk` |
| 흐림→맑음 날씨 효과 | `function weatherFx` |
| 구름 탑 겉모습 | `function drawCloudTower` |
| 엄마 대사·집 소품 | `엄마:` , `async function propTalk` |
| 하는 법(도움말) | `id="helpBtn"` 근처 `openHelp` |

## 저장 데이터
- localStorage 키: `weather-monster-v1` (교사 모드는 `weather-monster-teacher`).
- 저장 데이터에 `ver:'weather1'`이 있어야 불러옵니다. 지도 좌표를 크게 바꾸면 예전 저장이 벽 속에 갇힐 수 있는데, 걸을 수 없는 칸이면 자동으로 집에서 다시 시작하게 되어 있습니다.
- 꼭 필요할 때만 키나 `ver`를 바꾸세요. 바꾸면 학생들의 진행이 처음부터 시작됩니다.

## 확인 방법
1. 로컬에서 `python3 -m http.server` 후 `http://localhost:8000/` 열기
2. 주소 끝에 `#teacher`를 붙이면 교사 모드(모든 구역 열림, 따로 저장)로 빠르게 확인할 수 있습니다.
3. 개발자 도구 콘솔에서 `__sosu`로 테스트할 수 있습니다. 예: `__sosu.station(1)`(관측소 공방 시작), `__sosu.tp(21,6,'town')`(순간이동), `__sosu.S`(저장 상태).
4. 고친 뒤 새 게임 시작 → 걷기 → 관측소 공방 → 전투가 오류 없이 되는지 확인해 주세요.
