# 진행 11-foundations

상태: 진행 중(코디네이터 신호마다 10개씩). 끝낸 문서 30 / 101.

순서는 `node dev/graph.mjs topo` 에서 이 묶음 문서만 뽑은 순서다. batch-11 목록 파일은 가나다순이라 그대로 쓰지 않는다. GitHub 렌더 검사는 돌리지 않는다.

## 끝낸 문서

| id | 고친 요지 |
| - | - |
| proofs | Gödel 정리의 조건(산술, 기계적 공리)과 연속체 가설의 ZFC 조건, 연결사 기호 정의, 공집합 전칭명제 단계, 귀류법과 경우 나누기 예, 각주를 귀류법 자리로 |
| mathematical-induction | Peano 귀납은 1차에서 공리 도식, 계승과 Fibonacci 첫 값, 정렬성 동치 증명의 빠진 단계, 부등식 강화의 마지막 단계와 블록, "닿는다" |
| sets | 곱집합 정의, 여집합의 A⊆U 조건, 공허한 참 단계, 분배법칙 식과 예, 단사·전사와 크기 비교 정의, Cantor 증명의 D∈P(A) 단계, OpenStax 각주를 맞는 문장으로 |
| de-morgan-laws | 격자 판을 Boole 대수로 좁힘(보원 정의), 직관의 등식 이름, 쌍대성에 ∅와 U 교환, 쓰는 법칙 전부, Kripke 강제 조건, 직관주의에서 남는 방향, Jankov 각주에 SEP §6.1 |
| equivalence-relations | 세 조건이 보장하는 것은 분할, 절댓값 반례를 −1, 2 로, 연결 성분은 동치 폐포, single-linkage 서술, 완전 불변량 조건, 몫위상 정의, 동치류 서로소 증명 사슬, 근거 없는 각주를 분할 자리로 |
| first-order-logic | 완전성은 모든 모델에서의 참, 불완전성 조건, 결정 불가능성은 항수 2 이상, 상향 LS 는 하향과 함께, SMT 문장 고침, 배정과 만족 정의, 건전성 단계, Henkin·Church–Turing 이름 뺌 |
| foundations-overview | Gödel 한 줄 설명, Mordell–Lang 은 차분체가 아닌 미분적으로 닫힌 체, Suslin 은 MA 와 ¬CH, MA 필터 서술, 다섯 부분체계, 조건 빠진 Ax–Grothendieck, o-최소, Kőnig, Morley, Hrushovski 이름 뺌, ccc 풀이 |
| functions | 함수를 정의역·공역과 그래프의 묶음으로, 전사 오른쪽 역은 선택공리와 동치, 역함수와 항등함수 정의와 증명, 상의 교집합 예, 역상의 여집합 식, 연속함수와 가측함수, 특성함수와 2^A |
| cardinality | 무한 수열 비가산은 원소 둘 이상, 유한 경우 재번호, [0,1] 길이 1, LS 와 Skolem 역설 조건, 정의 가능 실수는 바깥 논증, 실수 = 2^ℵ0 증명, < 정의, 각주를 유리수 나열로 |
| intuitionism | Curry–Howard 대응 순서(∃ 의존합, ∀ 의존곱), Harrop 문장 삭제, 네 입장, 선택수열 정의, 귀류법 범위, 이중부정 번역 방향, 반례 모형, SEP 에 없는 Brouwer 진단과 Bishop·Markov 문장 뺌, 각주 절 번호 고침 |
| curry-howard | ∃ 는 의존 쌍 타입, 곱·합·단위·빈 타입 정의, 배중률 부재는 정규형 논증으로, ⊥ 와 fix 항, 우회와 절단, K·S 의 타입과 SKK, 출처 없는 Griffin·기계 검증 문장 뺌 |
| homotopy-type-theory | Π·Σ 정의, J 의 계산 규칙, isContr 식과 맞바꿈 섬유, idtoeqv 는 항등 동치에서, 일가성은 isequiv, n-타입 층위 출발점, 집합 모형 서술, 원의 기본군은 부호화-복호화, 열지 못한 책 각주 뺌, 표준성 |
| higher-inductive-types | 자기모순 문장, ap 와 경로 합성 정의, 상수족 예, R 은 명제값, 짝수 관계 a+b, 구면은 정의, 함수 외연성 단계, 실수는 고차 귀납-귀납 타입(nLab), π_n 은 n ≥ 1 |
| lowenheim-skolem | 정리의 범위, 증인 반복, 언어 크기 정의, 한정사 소거 풀이, Skolem 닫기 반복, ⊥ 와 완전성 단계, Tennenbaum 은 PA, 비표준 해석학 각주를 출처 문장으로, Lindström 진술, 분류 이론 각주를 SEP 1차 모형론으로, 독립성 문장 |
| mathematical-platonism | 유명론과 대상 실재론 정의를 SEP 대로, 필수불가결성 결론은 개입의 당위, Field 보수성 정의, 출처에 없는 인덱스 반론과 agnostic platonism 뺌, CH 독립에 무모순 조건, 각주 절 번호 |
| logicism | 수 정의를 외연의 외연으로, Hume 원리는 유한 모형 없음, 역설은 논리주의보다 뒤, Russell 역설 유도, 출처 없는 연도·Quine 인용·Boolos–Heck 상호 해석 뺌, 2차 논리가 잃는 셋, 불완전성 조건, 추상화 기준은 열린 문제 |
| mathematical-structuralism | 2 는 셋째 위치, ℝ 과 ℝ² 는 덧셈군으로는 동형, 집합론적 구조주의 해석, 대표 셋, 위상구조, 자기동형사상 정의와 자연수의 항등성, 일가성 공리, SEP 절 번호 |
| model-theory | Łoś–Vaught 의 κ ≥ 언어 크기 조건, Ax–Grothendieck 은 완전성에서, 실폐체는 순서 언어, 종결식의 최고차 계수, 동형사상과 정의 가능 집합 정의, 부정 소거 단계, Tarski 결정 절차 단계, Marker ISBN, Morley·Hrushovski DOI |
| ehrenfeucht-fraisse-games | 선형순서 전략에 가상 끝점, G_ω 에서 Q 와 R 의 결론, 첫 판 경우 나누기, ∀ 깊이, 귀납의 강화 진술, 연결성은 환원, 골린→고른, 각주를 연 Libkin 하나로 |
| fraisse-limits | 비동형 예가 틀림(연결 그래프로 바꿈), 유도 부분그래프, A∪B 밖의 점, 매장 정의, 결합식, 존재 증명의 나이, 한정사 소거 근거는 균질성, 유한체 위 벡터공간, 극단적 순종성은 Ramsey 성질, 0-1 법칙 서술, DOI·arXiv |
| gaifman-locality-theorem | 전단사 짝 진술은 Hanf 국소성, 한정사 깊이, 경로 없으면 무한 거리, 기본 국소 문장은 m ≥ s(2r+1) 일 때, 관계 언어 조건, 확인 못 한 반지름 상한과 Libkin 각주 삭제, Fagin 증명 서술, 오타, DOI |
| order-theory-overview | Heyting 대수의 배중률, 범주와 준순서, 서수 정의, 비교 가능성 그래프 인식, 시작 문서, 분야 밖 선수지식, cpo 와 ATR₀ 풀이, Arrow 후보 수, 중위 투표자 홀수, Ehrhart 한 칸 밀기 |
| partial-orders | DAG 대응은 추이적 폐포, Hasse 도형은 유한일 때, Szpilrajn 과 Zorn, 선형 확장 정의, #P 완전 각주, 정보 순서의 비교 불가능성, 명제 동치류, 스케줄링 가정, Pareto 정의, 예시 확인 |
| arrow-impossibility-theorem | 약순서는 부분순서가 아님, 비독재 조건, 2판 형태는 SEP 각주, 2 후보 반례의 유권자 수, 증명 3단계의 a–c 순서 유지, d′=d 근거, 초필터 정의, 승인 투표, Kalai 판본 조건과 arXiv 각주 |
| dilworth-theorem | 귀납 증명의 경우 나누기, 이어 붙이기 근거, Mirsky 역할 맞바꿈, König 로 너비, Greene–Kleitman 은 반사슬 판본, 처리기 수, 서로소 경로 덮개는 매칭, 유량은 정점 덮개 |
| comparability-graphs | 선형 시간은 방향 주기 구성만, 부분순서의 비교 가능성 그래프 정의, 역 방향 근거, C₅ 반례, 클릭과 독립집합 정의, Gilmore–Hoffman 은 C₄ 없음, 순열 그래프 역 서술, DOI |
| galois-connections | 왕복 방향, 반변 예시 확인, 폐포 세 조건 확인, 동치의 역방향, 반변 멱등성 단계, 완비 격자의 공집합, 최소 고정점, Kleene 대비, 왼쪽 짝 유일성, 하한 보존 반례, Galois 확대 방향, 개념 표 추가, 지지도와 안정성, 각주 장 번호와 ISBN |
| domain-theory | 정의되지 않는 경우, 반복값 예시, 부분함수 cpo 근거, 연속성 근거, 유한 근사원과 대수적 정의, Kleene 각주는 Abramsky–Jung, 단조 반례, Cantor 정리와 [D→D], 높이 유한 조건, 정지 문제, Hausdorff 조건, widening, μ 계산은 Knaster–Tarski, Scott 1972 각주 삭제 |
| gibbard-satterthwaite-theorem | 개요 예시 프로필, Borda 원어, 최다득표 규칙과 조작 조건, 정리 조건, 전사성 원어와 예시, 2 후보 반례, 단조성 증명, Pareto 보조정리, 추이성, 독재자 1위, 단봉 홀수, VCG, NP-완전 각주, 약우월 전략, DOI |
| kemeny-ranking | 최소화 대상, 나머지 순위 값, N 정의와 예, Condorcet 승자 증명, Pareto 근거, 독립성 위반 프로필, Mallows 정규화, 세 유권자 NP-어려움 arXiv, Slater 순서, DOI |

## 남긴 문제

없음.
