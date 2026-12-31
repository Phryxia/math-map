# 진행 11-foundations

상태: 끝. 끝낸 문서 101 / 101.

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
| kripke-semantics | 원자 절과 부치 정의, Kripke 틀 용어, 같거나 더 많은 정보, 지속성 증명, Glivenko 정리, 소 이론 정준 모형, PSPACE-완전 각주와 coNP 비교 정정, 위상 함의 식, 상대 의사보수, 근거 없는 응용 문장 삭제 |
| may-theorem | 찬성 둘과 하나 기권 단계, 결정성 조건, -D 정의, 성분 부등식, 위원장 규칙의 양의 반응성 위반, 다수결의 양의 반응성 확인, Arrow 조건 이름, 중위 투표자 조건, JSTOR 와 강의 자료 각주 |
| median-voter-theorem | 홀수 조건, 일대일 다수결과 중앙값 정의, 21.8 평균, 전순서 선호, 약한 Condorcet 승자, 과반 단계, 추이성 증명, Condorcet 역설, 전략 저항성 정의, Moulin 의 ±∞ 와 홀수, McKelvey 각주, Hotelling 가정, DOI |
| one-third-two-thirds-conjecture | 로그 오목성은 Kahn–Saks, 위치 차 기댓값 조건, 폭 정의, 균형 쌍 예, 열린 문제 출처 Chan–Pak, 배율 2.14, DOI |
| order-lattices | 부분공간 포함 순서와 첫 링크, 보수와 상대 의사보수 정의, 모듈러 예 확인, 부분격자 정의, 근거 없는 인명 삭제, M₃ 는 한 평면, 이음기약과 하향닫힌 집합 정의를 앞으로, 이음 보존과 전사 증명, Stone 은 특수 경우가 아님, Jordan–Dedekind 조건과 유한 길이, Lindenbaum 동치류, ISBN |
| boolean-algebras | 배중률 문구, 열린집합 보수 반례, 멱집합 기호, Boole 환 이름, 2^(2^n) 개수와 근거, 초필터 예, 소 아이디얼 링크 문구, 원자 증명, 무원자, Stone 1936 각주, BPI 문장 정리, 콤팩트성 대응, 완전성 식 한국어와 초필터 단계, 측도 대수와 포함배제, 초곱과 강제법 링크, 계층 문장 정정 |
| heyting-algebras | 만남, 이음, 0, 1 정의, 배중률을 증명하지 않음, 함의 예 확인, frame 과 Kripke 틀 구분, 상향닫힌 집합과 IPC 정의, 유일성 증명, 다양체 설명, 1⇒2⇒3 증명, 정칙 원소 이음 반례, Glivenko 각주, 결정 가능성 나열 논증, 이음기약과 소 필터 정의, 근거 없는 인명 삭제, Tarski 1938 각주, 중간논리 역순 동형, locale 문장 정리, 단순 타입 함의 조각, 토포스 링크, 근거 없는 절 삭제 |
| peano-axioms | S 설명, 서로 다른 원소 단계, ℕ 확인, 매개변수 있는 귀납 도식, 0+n=n 증명을 재귀 등식 뒤로, 재귀 정리를 범주성 앞으로, 1차 PA 의 비범주성, 부등호 정의, 비동형 단계, 콤팩트성과 Löwenheim–Skolem, 재귀적 공리화 풀이, Goodstein 은 Kirby–Paris, 강화된 유한 Ramsey, 한정사 없는 귀납과 PRA, 증명론적 서수 정의, 귀납적 집합 교집합, 보존적 확장 정의, ISBN 과 DOI, Gentzen 1943 각주 |
| godel-incompleteness | 개요에 두 정리, Tarski 순서 문장 정정, 가설 문구, Q 정의, Presburger 와 참인 산술 각주, 표현 가능성 정의, 파생 조건의 강도, 대각선 구성, ω 무모순성 정의, 제2정리 가설과 유도, Hilbert 프로그램 링크 문구, 완전성에서 결정 가능성 방향 정정, 마음 논증 문구, Gentzen 과 Kirby–Paris 각주, CH 와 AC 독립성은 L 과 강제법, K4 와 GL 구분, 증명 가능성 논리 각주 |
| formalism-hilbert-program | 이상적 원소 각주, PA 정의 예와 약어, Tait 와 PRA, 실재 명제 설명, 상한 예 정정, 보존성 증명, 완전성 목표 각주, Bernays 와 Detlefsen, 서수 링크, 증명론적 서수 정의, 서수 분석 각주와 Γ₀, 상대화 프로그램과 역수학 링크, 근거 없는 해석 문장 삭제, 큰 기수와 Con(ZFC) 정정, 결정 문제와 정지 문제, 각주 절 번호 |
| peirce-law | Bernays–Tarski 귀속 정정, Griffin 서술을 논문대로, ⊥ 와 ¬ 정의, 전건 긍정과 공리 도식, A→A 증명 예, Kripke 함의 조건, 건전성 정리, 이중부정 제거 두 방향, 함의 공리화 문장, call/cc 타입, Gödel–Gentzen 번역 정의, DOI |
| prenex-normal-form | Σₙ 은 블록 n 개, 빠진 ∧∃·∨∀ 규칙, 고전 논리와 비지 않은 정의역 조건, 이중부정 지우기, 교대 횟수가 달라지는 예, Skolem 함수 인자, 선택공리와 만족가능성, ∀∃ 예, 해석적 계층 링크, 원어, Enderton 절 번호 |
| herbrand-theorem | 등호 없는 언어 조건과 반례, 한정사 없는 몸체, 상수 해석, 증명 세 단계, 콤팩트성 진술, 반결정 가능성, 결정 불가능성은 Church 정리, Skolem 예, Henkin 구성과의 차이, Fitting 절 번호와 ISBN |
| paris-harrington | Peano 공리계를 1차 Peano 산술로, {5,9} 예 정정, 동질 집합과 m≥n, 반례 색칠 제한 단계, 무한 Ramsey 진술, 유한 Ramsey 논증 문장, 확인 못 한 8색 F_ε0 진술을 Wikipedia 서술로, 고정 n, 비표준 모형 단계, 보존적 확장과 ACA₀′ 각주 |
| first-order-zero-one-law | 역방향 아님(연결성), Łoś–Vaught 조건 셋, 희박 그래프 예를 K₄ 와 α=2/3 로, 완전성에서 극한 확률 단계, 그래프 공리 정의, 확장 공리 첨자, 확률 계산 단계, Codd 정리, Fagin 언어 조건, DOI |
| resolution | 인자화 없는 이항 결의는 완전하지 않음(반례), Robinson 규칙과 mgu, 건전성 경우 나누기, 명제 수준 귀납 증명, 들어 올림, 귀결 비완전 예, 전처리 예, 비둘기집 절, 반박 완전성은 짧음을 보장하지 않음, CDCL, SLD, Church 정리, DOI |
| abstract-interpretation | 지연 위드닝 예 정정(node 계산)과 임계값 위드닝, 팔면체를 팔각형으로, 구간 끝점 ±∞ 와 Galois 삽입, x−y 범위, 하강 반복과 내로잉 정의 위치, 완전성 정의, 건전성 식, 고정점 전달 증명, α 공식, Astrée 서술, 근거 없는 활용 삭제, DOI |
| constructible-sets | 여집합 서술 정정과 (x,xy) 예, 대수적 폐체 조건과 실수 반례, 무한체 조건, Zariski 위상 근거, Boole 대수 근거, 증명을 h^d 나머지로(g=t(t−x) 반례), ACF 매개변수, ACF_p 완전성, 조밀성, o-최소, 점 세기, 확인 못 한 Eisenbud 각주 삭제 |
| scott-d-infinity | 적용에 e_{n,∞}, 합성의 수렴은 D∞ 위에서, D₁ 을 D₂ 에 넣는 사상, ⊤ 는 두 원소 D₀ 에서, Scott 정리 조건, 이진 트리, Cantor 부등식, 1969 년은 Scott 1980, 단조와 Scott 연속, 연속성 증명, 표준 사상 정의, 의미 함수, Böhm 나무, DOI |
| second-order-arithmetic | 계층은 덩어리 수, Δ⁰₁ 내포는 조건부 공리, ATR₀ 는 가산 정렬순서, 아래 첨자 0 의 뜻, Cantor–Bendixson 과 비교 정리, 실수 부호화, Σ⁰ₖ 내포는 ACA₀, 초산술적 집합, 보존성 정의와 PRA, 두 종류 1차 이론, ISBN |
| reverse-mathematics | 치역 역방향 논증을 수렴 속도로, 내포 도식의 자유변수 조건, 빠른 Cauchy 수열, 아래 첨자 0, 유계 한정사와 Δ⁰₁, 나무 정의, WKL 역방향의 분리 집합, 저차 기저, RT²₂, PRA 보존성 출처 |
| stable-theories | 안정과 ω 안정 구분, 완비 타입 정의, 순서 성질에서 불안정으로 가는 단계, 정의 가능 타입, Morley 위수 정의, forking 용어와 정의, 반그래프 정리, Hrushovski 출처 |
| morley-categoricity | π, e 를 π, e^π 로(Nesterenko), 증명 둘째와 셋째 단계, Vaughtian 쌍 정의, 가산 모형 차원 d₀, Baldwin–Lachlan 의 무한 모형 조건, acl 정의, 교환 성질, DOI |
| delta-system-lemma | 유한 μ 에서 μ^{<ℵ₀}, Cohen 강제의 같은 정의역 단계, 유한지지 반복의 귀납 가정, 정칙 기수와 μ^{<λ} 정의, 뿌리 밖 부분의 계산, Kunen 정리 번호와 ISBN |
| trakhtenbrot-theorem | 유한 선형순서로 한정, 콤팩트성 실패 예, 함수 기호 조건, 열거 방법, 유한 모형이 실제 계산인 이유, 데이터베이스와 BS 부류 출처, 러시아어 원제 |
| ultraproducts | 개요의 체 예, 초필터 세 조건, Fréchet 필터, 동치관계와 함수기호 해석, 번호 3 자리, Łoś 증명, 콤팩트성 증명, Ax–Grothendieck 예, 포화, Hewitt 출처 |
| internal-set-theory | 표준 자연수 비집합 논증을 귀납으로, 표준부분 증명의 집합 표기, Powell 과 초멱, 공리 순서, 전이 쌍대꼴, 불법 집합 형성, Loeb 측도 서술, 섭동 문장 삭제 |
| ax-grothendieck | F̄₅ 의 계승 지수 사슬, 표수 p 는 F̄_p 에서 보이고 완전성으로 넓힘, 특성 0 이전 원리 증명, Jacobian 추측과 Rudin, Chevalley 정리 관계, 차수 2 이상 비단사 증명, 계수 개수 |
| order-polytope | 꼭짓점 증명의 값 범위와 볼록 껍질, 단체 덮기, 순서 다항식이 다항식인 이유, 사슬 다면체와 Stanley 전단사, #P 근사 출처, 혼합부피 진술, DOI |
| o-minimality | 준해석적 집합을 대역적으로(Denef–van den Dries), 셀 분해 정의와 증명 개요, 정의 가능 연결, 끝점 없는 조밀 순서, 차원 4장, Pila–Wilkie 와 Pillay 서술과 출처 |
| pila-wilkie-theorem | 직선 담기 오류(무리 기울기), 매개변수화 조건, 초곡면 교차 귀납 고침, Masser 하한, 2^(p/q) 무리성, 39개, DOI 넷 |
| stanley-inequality | 반대 포함 증명을 직접 적음, 단봉성 서술, Alexandrov–Fenchel 대입, 계수 비교 근거, 순서 다면체 정의, Ma–Shenfeld |
| weak-konig-lemma | 앞부분 정의, 저차 모형 구성, 보존성 정의와 Friedman/Harrington 귀속, Hilbert 프로그램(Tait, Simpson 1988), RCA0/ACA0 풀이 |
| well-quasi-orders | 무한 수열로 정의, 부분열 같은 글자 조건, 최소 나쁜 수열 단계, 유한 기저 증명, WSTS 정의, 단순화 순서 조건, DOI 여덟 |
| kruskal-tree-theorem | 놀이 길이 다섯과 천, 최소 나쁜 수열 첨자, Higman 곱, TREE 같음 비교와 TREE(2), ATR0 서수 Γ0, 나무폭 링크 |
| banach-tarski | 회전 귀납을 점의 상으로, 빈 낱말 분할, D 흡수 회전 조건, 적어도 하나 비가측, Tarski 와 Banach 측도 조건, Hahn–Banach 로 충분 |
| zfc-axioms | 순서쌍 짝 세 번, 곱집합에 합집합, 분리를 치환에서, 독립성 조건, 분리/치환 공리꼴 용어, 공리식 묶인 변수, 귀납적 집합 정의 |
| ordinals | 서수 정의의 반사 관계, α+β 왼쪽 단조성 반례, 정칙성 동치 조건, Burali-Forti 모순 근거, Gentzen 체계, 기수 정의 |
| axiom-of-choice | 약한 형태 관계 바로잡음, 대수적 폐포는 AC 보다 약함, 정의 가능 정렬순서, 직관주의 서술(Diaconescu), 부분열 예 교체, Zorn 증명 극한 단계 |
| borel-hierarchy | Polish 정의, Π⁰₁ 정의, 수렴점 집합 닫힌 안쪽, 가산 공간 예외, 사영 정의, 연속점 집합, Lusin 분리로 Suslin, Moschovakis 7B |
| constructible-universe | Def(X) 식, 응축 보조정리 논증, 일반화 연속체 가설 증명, Scott 증명(가장 작은 측도 가능 기수), Jensen DOI |
| continuum-hypothesis | 무모순성 조건, 강제 용어 정의, Gödel 1938 단락, ccc 와 Δ 체계, Easton 과 Silver, Woodin 두 논문 쪽수, 구조주의 문장 삭제 |
| fast-growing-hierarchy | ε₀ 와 기본열, 단조성 단계, 증명 가능 전역 함수 정의, 증명론적 서수 바로잡음, Goodstein 과 PH 응용 |
| forcing | 추이 모형 정의, 필터 세 조건, 표준 이름, 정의 가능성 증명, ctm 존재는 가정, A_ξ 논증, Coll 은 ccc 아님 |
| boolean-valued-models | 완비 Boole 대수 절, 한정사 값, RO(P) 와 e(p) 귀납, 몫 모형 바로잡음, Bell 판과 ISBN |
| goodstein-theorem | 밑 올리기 설명, 계수 오른쪽, α_n 정의, 단조성 논증, Cichon 독립성, PA 무모순성 문장을 ε₀ 초한귀납 동치로 교체 |
| iterated-forcing | 이름과 확대 모형 원어, dom 조건, 극한 단계 조건과 순서, 두 단계 분해, ccc 귀납 증명, 2^ℵ1 = ℵ2 조건과 부기 함수, Shelah 판, Laver 논문 |
| large-cardinals | 무모순성 강도 방향, 측도 가능 비가산과 κ 가법, 기본 매장 정의, Vκ 공리 확인 보완, Scott 와 Kunen 증명, Woodin 가정은 초콤팩트, Kunen ZF 미해결 |
| determinacy | 열린 게임 환원 주장 바로잡음, Baire 공간 기저, 전략 정의역, 좋은 위치 증명 완성, Borel 결정성 절, 비결정 집합 구성, 귀결 출처 |
| large-cardinal-hierarchy | 무모순성 비교를 불완전성으로, 초콤팩트 정의 바로잡음, 정상집합 예, 약콤팩트에서 Mahlo 반사, γ-강 논증, Silver 와 0♯, SCH 정의와 Gitik |
| laver-forcing | Cohen 실수 주장 삭제, 기호 정의, Laver 성질 한계식, 지배 논증, 순수 결정의 범위, Cohen 배제 논증, 출처 DOI |
| borel-conjecture | Cantor 논증, CH 구성을 제1범주 F_σ 열거로, Laver 모형 논증, 틀린 동치를 cov(M) ≤ non(SN) ≤ non(N) 으로 교체 |
| martins-axiom | 필터 정의, ccc 이유, Solovay–Tennenbaum 증명, 측도와 범주 진술 바로잡음, Suslin 문제, Whitehead 와 Shelah |
| projective-hierarchy | Suslin 귀속 삭제, 사영과 경계 정리, 나무 계수 분해, 균등화 정의, PD 귀결 출처, Kechris 절 번호 |
| proper-forcing | 개요 범위, 초등 부분모형과 일반 조건, 미리조밀 정의, 덮개 성질 바로잡음, Namba 비고유 논증, PFA |
| random-real-forcing | 측도 대수와 Borel 부호, 특징짓기, 지배하지 않음 진술, Cohen 과의 방향, B_κ 의 cov, Solovay 모형 |
| cardinal-characteristics | 네 불변량 정의 보완, 셀 수 있는 아이디얼 계산, 유계와 지배 정의, 평행이동 논증, 무모순성 문장을 Cichoń's maximum 으로, 대칭 서술 바로잡음 |
| erdos-sierpinski-duality | 조밀한 곳 없는 집합 용어 통일, 분해의 Baire 단계, 증명 흐름 세 단계, 쌍대성 원리 범위 제한, Oxtoby 19장과 20장 |
| luzin-sierpinski-sets | 열거를 제1범주 F_σ 집합으로, 서로 다른 점 고르기, Sierpiński 집합은 비가측으로 바로잡음, 쌍대 사상 정의, Sierpiński 1928 귀속 |
| structural-set-theory | 불합격 판정으로 다시 씀, von Neumann 과 Zermelo 예, ETCS 열 공리, 일가성 정의와 2 의 맞바꿈, BZC 세기, 배중률과 입방체 타입 이론 출처 |
| surreal-numbers | 1+½ 단계, ≤ 정의를 예 앞으로, 0≤0 과 {−1∣1}=0 확인, 진모임 매장 단서, 탄생일 ω 에 ω 와 ε, ⅓ 근사열, 1+ω 와 ω+1 대비, 게임 절 바로잡음 |
| suslin-problem | 상한 조건, 나무 용어 정의, 선과 나무의 왕복 구성 바로잡음, ◇ 와 MA(ℵ₁) 정의, 독립성과 CH 관계 바로잡음, Whitehead 와 Aronszajn 귀속 |
| weak-choice-principles | 원어 병기, DC 예를 관계로, DC 에서 가산 선택 유도, 함의 절 출처, DC 가 UL 을 함의하지 않음, Banach–Tarski 를 UL 행으로 |
| zilber-trichotomy | 강최소와 acl 정의, 잘못된 교차 증명 삭제, 삼분 진술을 출처대로, Hrushovski 반례와 Zariski 기하 바로잡음, 활용 다시 씀 |
| differentially-closed-fields | 정의를 해 하나로, 공리 출처, 미분 폐포와 소모형, 최소성 귀속, 삼분과 비직교 정의, Painlevé 바로잡음, 안 쓰는 각주 삭제 |
| group-configuration | acl 과 해석 가능으로, 독립 정의, 범위를 유한 Morley 위수로, 군의 해석 귀속, 증명 다시 씀, 체 배치의 위수 바로잡음 |
| strongly-minimal-groups | Reineke 귀속과 증명 개요, 켤레류 지표 논증 바로잡음, acl 과 독립 정의, Hrushovski–Pillay 진술, 예의 위수 구분 |
| groups-of-finite-morley-rank | 위수와 지표 정의, 정도 공식, 내림 사슬 조건 출처, 불가분 원어, 대수적 닫힘 다섯 단계, 작은 위수 분류와 네 유형 바로잡음 |
| bad-groups | 정의가 문헌마다 다름을 밝힘, PSL₂ 정의, B 가 멱영 아님 단계, 잘못된 덮개 논증 삭제, 대합과 유형 바로잡음, 2n+1 결과를 Wagner 로, Frécon 증명 개요, 위수 4 |
| zilber-indecomposability | 회전 예를 틀 밖 비유로, 원어 병기, 정도 주장 바로잡음, 진술에 역원 넣음, 안정자 단계 출처로 넘김, K=H, 교환자 규약, 나쁜 군 활용 바로잡음 |
| cherlin-zilber-conjecture | Zilber 체 정리의 가정과 결론을 출처대로, 짝수형 증명의 마지막 단계, Morley 위수와 원소 위수 구분, 근거 없는 역사 서술 삭제, ISBN 과 DOI |

## 남긴 문제

없음.
