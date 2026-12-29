# 진행 10-computation

상태: 끝. 끝낸 문서 314 / 314.

순서는 `node dev/graph.mjs topo` 에서 이 묶음 문서만 뽑은 순서다. batch-10 목록 파일은 가나다순이라 그대로 쓰지 않는다. GitHub 렌더 검사는 돌리지 않는다.

## 끝낸 문서

| id | 고친 요지 |
| - | - |
| computation-overview | 갈래 첫 문단의 여섯 갈래를 한 문장에 몰아넣은 것을 목록으로 나눔 |
| amortized-analysis | 줄어드는 배열의 반례가 매번 크기를 바꾸지 않아, 실제로 계속 크기가 바뀌는 연산 순서로 고침 |
| misra-gries | 합치기에서 c_k 를 0 으로 두는 조건을 쌍이 k 개보다 적을 때로 고침. 직관 절의 표는 맞음 |
| online-algorithms | 살 돈에 닿을 때쯤, 결정해야 하는 자리에서를 고치고 동적 최적성 추측의 진술을 바로 적음 |
| k-server-problem | 개요가 조건 없이 k 배를 보장한다고 쓴 것을 직선과 나무로 좁히고 일반 공간은 추측이라 적음. 직관 계산과 퍼텐셜 증명은 맞음 |
| list-update-problem | 그대로. 직관의 비용, Sleator–Tarjan 의 분할상환 계산, 하한 2n/(n+1) 이 맞음 |
| computability | 층위를 고치고, 정지 문제 여집합이 인식 불가능한 근거를 적고, P 와 NP 의 풀이를 맞추고, SEP 각주를 그 출처가 다루는 Church–Turing 문장으로 옮김 |
| cellular-automata | 그대로. 규칙 90, 30 의 번호, 처음 네 줄, Lucas 정리의 줄, 생명 게임 반례가 맞음 |
| finite-automata | 언어 계층 다섯 부류를 기억 장치 넷으로 가른 문단을 고침. 결정가능과 재귀적 열거가능은 기계가 늘 멈추는지로 갈림 |
| buchi-elgot-trakhtenbrot-theorem | 공백이 아닌, 내친다를 고침. abab 와 X 가 세 줄을 만족하는지 다시 셈 |
| buchi-automata | 내쳐진다를 고치고 Büchi–Landweber 의 결정화가 Muller 오토마타로 가는 McNaughton 정리임을 적음 |
| context-free-grammars | 절 이름의 으로의, Chomsky 계층의 층을 고침. 정규형 예와 PCP 환원은 맞음 |
| halting-problem | 출처 없는 연도 둘을 뺌 |
| kleene-recursion-theorem | 같은 수다, 와의, 자리 두 곳을 고침. 고정점 없는 함수의 예와 Rice 정리 증명은 맞음 |
| knuth-morris-pratt | 그대로. 실패 함수 값, 검색 추적, 주기 m−π(m), 오토마타 최소성 논증이 맞음 |
| boyer-moore | 직관 표가 나쁜 글자 규칙만 쓴 것임을 적고, 좋은 접미사 표를 두 경우로 나눠 어느 실패 함수로 구하는지 고침. 표의 비교 수 15 를 다시 셈 |
| lambda-calculus | 증명 보조 도구 문장에 붙은 1984년 책 각주를 뺌(Agda, Lean 보다 앞선 책). 출처 없는 연도 둘과 pred 구성의 이름, 절 이름의 에서의를 뺌 |
| linear-temporal-logic | F ack 가 참인 시점을 모든 시점으로 고치고, 번역의 수용 조건이 일반화 Büchi 임을 적고, 공백성을 비어 있는지로 고침 |
| computation-tree-logic | 상태에서의 참을 고침. AF idle 계산과 EG 알고리즘은 맞음 |
| mcnaughton-theorem | 같은 문서를 가리키던 문장을 Büchi 오토마타 문서로 바로 적음. Rabin, 패리티 조건의 예와 여집합 구성은 맞음 |
| p-np | P=NP 를 두 비용의 차수가 같다는 주장으로 쓴 것을 고치고, 알고리즘 부재가 정지 문제의 것임을 적음 |
| boolean-circuits | 그대로. 세기 논증, 깊이 3, 조언 문자열, Håstad 하한이 맞음 |
| np-completeness | 각주가 받치지 않는 Levin 의 연도를 빼고, Tseitin 변환을 같은 방법이라 쓴 것을 부분식마다 새 변수로 고침. 3SAT 분해의 할당을 다시 확인함 |
| approximation-algorithms | 출처 없는 이름 둘을 빼고 무작위 초평면 반올림을 적음 |
| counting-complexity | 각주 하나가 세 예를 받치던 문장을 나누고, Jones 다항식 판정을 특수한 점을 뺀 #P-난해로 고침 |
| fagin-theorem | 출처 없는 이분법 증명자 이름을 빼고 제약 만족 문제와의 관계만 남김 |
| immerman-vardi-theorem | 너비 우선 탐색의 관계 R_i 가 가리키는 길이를 i-1 이하로 고침 |
| k-center | k-means++ 를 가장 먼 점 선택의 결정적 판본이라 한 틀린 문장을 거리 제곱 비례 표집으로 고침 |
| parameterized-complexity | 출처 없는 Nemhauser–Trotter 이름을 뺌 |
| exponential-time-hypothesis | 고칠 곳 없음 |
| balanced-binary-search-trees | 높이를 노드 수로 셀 때의 초기값을 N(1)=1, N(2)=2 와 F_(h+2)-1 로 맞추고, splay 분할상환의 시작 트리를 노드 n 개로 고침 |
| b-trees | 정의 절의 발표 연도 문장을 빼고 각주를 정의에 담음 |
| binary-heaps | 최소 힙의 힙 정렬이 내림차순이 된다는 것과 오름차순의 최대 힙을 적음 |
| binomial-heaps | 정의 절의 제안 연도 문장을 빼고 각주를 정의에 담음 |
| fibonacci-heaps | 정의 절의 제안 연도 문장을 빼고, 키 감소의 퍼텐셜 변화를 새로 붙는 표시까지 넣어 4−c 로 셈 |
| interval-trees | 고칠 곳 없음 |
| k-d-trees | 정의 절의 제안 연도 문장을 뺌 |
| barnes-hut-algorithm | 직관 절의 수치를 다시 계산해 맞음을 확인함, 고칠 곳 없음 |
| leftist-heaps | 정의 절의 제안 연도 문장을 빼고, 자식을 바꾸는 이유를 부분 트리 크기에서 오른쪽 끝 경로 길이로 고침 |
| modal-mu-calculus | 고칠 곳 없음 |
| bisimulation | 고칠 곳 없음 |
| pairing-heaps | 정의 절의 제안 연도 문장을 뺌 |
| persistent-data-structures | 1989 년 논문이 합류 영속까지 정했다고 한 문장을 빼고 각주를 부분 영속과 완전 영속에만 담음 |
| constraint-satisfaction-problems | 다수 연산이 다형사상일 때 판정하는 국소 일관성을 쌍과 셋째 변수의 검사로 고침 |
| counting-csp-dichotomy | 고칠 곳 없음 |
| local-consistency | 고칠 곳 없음 |
| polynomial-hierarchy | 정의 절의 도입 연도 문장을 빼고, 출처 없는 정리 이름 대신 BPP 가 둘째 층에 드는 이유를 적음 |
| post-correspondence-problem | 예의 해와 첫 도미노 조건을 다시 확인함, 고칠 곳 없음 |
| comparison-sorting | 정의 절의 제안 연도 문장을 뺌 |
| binary-search | 예의 세 질의를 다시 따라가 맞음을 확인함, 고칠 곳 없음 |
| kolmogorov-complexity | 대칭 정보가 상수 오차로 성립하는 조건을 바로잡고, 출처 없는 정리 이름을 빼고, 압축 논법의 예를 소수가 무한히 많다는 증명으로 바꿈 |
| master-theorem | 고칠 곳 없음 |
| closest-pair-of-points | 정의 절의 제안 연도 문장을 뺌 |
| karatsuba-multiplication | 고칠 곳 없음 |
| natural-proofs | 넓음을 보이는 합집합 상한을 한 줄 더함 |
| radix-sort | 고칠 곳 없음 |
| range-trees | 정의 절의 제안 연도 문장을 뺌 |
| rank-pairing-heaps | 2형 순위 규칙의 0,i 경우를 원문대로 i 가 2 이상으로 고치고, 순위 상한과 키 감소 하한을 원문 조건대로 적음 |
| hilberts-tenth-problem | 출처 없는 연도와 이름을 빼고 Robinson 가설 문장에 각주를 담 |
| recursive-functions | 정의 절의 연도 문장을 뺌 |
| church-turing-thesis | 동치 증명을 Turing 논문의 부록으로 각주하고 출처 없는 연도를 뺌 |
| register-machines | 출처 없는 연도와 이름 셋을 뺌 |
| fractran | PRIMEGAME 단계 수를 다시 돌려 확인하고, 분수 목록을 두 줄로 나눔 |
| reservoir-sampling | 정의 절의 제안자 문장 둘을 빼고 가중치와 순위 값의 관계를 더함 |
| rice-theorem | 의미론적 성질 정의의 문장을 풀고 식 안의 영어 문구를 한국어로 바꿈 |
| rice-shapiro-theorem | 고칠 곳 없음 |
| graeffe-method | 출처 없는 역사 항목을 사실 서술로 바꿈 |
| horner-method | 고칠 곳 없음 |
| polynomial-deflation | 개요의 오차 수치를 다시 계산해 고침 |
| schwartz-zippel-lemma | 정의 절의 제안자 문장을 빼고 앞선 상한의 각주를 증명 뒤로 옮김 |
| isolation-lemma | 고칠 곳 없음 |
| seese-theorem | 목록과 각주 사이 빈 줄만 더함 |
| segment-trees | 고칠 곳 없음 |
| selection-algorithm | 정의 절의 제안자 문장 둘을 뺌 |
| set-cover | 정의 절의 제안자 문장과 출처 없는 이름 둘을 뺌 |
| dominating-set | 고칠 곳 없음 |
| skip-lists | 정의 절의 제안자 문장을 빼고 각주를 진술에 붙임 |
| smallest-enclosing-circle | 출처 없는 이름을 뺌 |
| solomonoff-induction | 고칠 곳 없음 |
| space-complexity | 고칠 곳 없음 |
| alternating-turing-machines | 정리 뒤의 제안자 문장을 빼고 각주를 진술에 붙임 |
| alternating-automata | 여집합 구성의 상태 수 표현을 고침 |
| generalized-geography | 정리 뒤의 제안자 문장을 빼고 각주를 진술에 붙임 |
| interactive-proofs | 정의 절의 제안자 문장 둘을 빼고 각주를 진술에 붙임 |
| gkr-protocol | 정리 뒤의 제안자 문장을 빼고 각주를 진술에 붙임 |
| mip-nexp | 정의 절과 정리 뒤의 제안자 문장을 빼고 각주를 진술에 붙임 |
| nc-hierarchy | 정의 절의 이름 유래 문장을 약어 풀이로 줄임 |
| barrington-theorem | 정리 뒤의 제안자 문장을 빼고 각주를 진술에 붙임. 교환자 예는 계산으로 맞춤 |
| parallel-prefix-sum | 빼기의 예 값 -7 을 -8 로 고치고 각주 정의의 순서를 맞춤 |
| splay-trees | 정의 절의 제안자 문장을 빼고 각주를 진술에 붙임. 높이 514 는 계산으로 맞춤 |
| sprague-grundy-theorem | octal game 의 번역을 misère Nim 문서와 같은 팔진 게임으로 맞춤 |
| misere-nim | 고칠 곳 없음 |
| star-free-languages | 고칠 곳 없음. 문법 모노이드 다섯 원소는 손으로 맞춤 |
| strategy-stealing | 고칠 곳 없음 |
| chomp | 약수 게임과 계산 절의 제안자 문장을 빼고 각주를 진술에 붙임 |
| strong-np-completeness | 기계 수가 고정되면 약한 NP-어렵다는 활용 문장이 기계 셋의 흐름 작업장과 어긋나 동일 병렬 기계로 좁힘 |
| monotone-circuits | 정리 뒤의 제안자 문장을 빼고 각주를 진술에 붙임. 자연 증명 활용 문장을 자연 증명 문서와 맞춤 |
| switching-lemma | 정리 뒤의 제안자 문장과 먼저 증명한 사람 문장을 빼고 각주를 진술에 붙임 |
| evasiveness-conjecture | 제안자 문장을 빼고 각주를 진술에 붙임. 결정적 결과인 이분그래프 정리를 무작위 판본 절에서 앞 절로 옮김 |
| fisher-yates-shuffle | 정의 절의 연혁 문장을 빼고 각주를 정의에 붙임 |
| time-hierarchy-theorem | 정리 뒤의 제안자 문장을 뺌. 테이프 수가 시간을 다항식 배로 바꾼다는 문장을 많아야 제곱으로 고침 |
| baker-gill-solovay-theorem | B 의 구성에서 길이를 앞 단계가 물은 문자열보다 길게 고르도록 고침. 출처 없는 증명 방법 문장 두 개를 뺌 |
| algebrization | 제안자와 연도 문장을 빼고 각주를 진술에 붙임. 서로소 하한의 길이를 N = 2ⁿ 으로 밝힘 |
| ladner-theorem | 정리 뒤의 제안자 문장을 뺌. 덧붙이기 증명을 Ladner 의 것으로 쓴 개요 문장을 고침 |
| todd-coxeter | 출처 없는 중간 폭발 사례 문장을 뺌. 예시 표의 관계자 순회는 손으로 맞춤 |
| dynamic-programming | 탐욕이 통하면 동적 계획법으로도 풀린다는 근거 없는 포함 문장을 거스름돈 반례로 바꿈. Hirschberg 알고리즘을 본문 링크로 바꿈 |
| edit-distance | 정의 절의 연도 문장과 정리 뒤의 제안자 문장을 빼고 각주를 진술에 붙임 |
| greedy-algorithms | 맞지 않는 문제에서도 근사해를 준다는 개요 문장을 고침. 제안자 문장 둘을 빼고 각주를 진술에 붙임 |
| hirschberg-algorithm | 정의 절의 제안자 문장과 활용의 제안자 문장을 빼고 각주를 진술에 붙임. 직관 표는 계산으로 맞춤 |
| knapsack-problem | 정리 뒤의 제안자 문장을 뺌. 가치 표의 B 값은 손으로 맞춤 |
| matrix-chain-multiplication | 제안자 문장 둘을 빼고 각주를 진술에 붙임 |
| optimal-binary-search-trees | 제안자 문장 둘을 빼고 각주를 진술에 붙임. e 표는 손으로 맞춤 |
| shortest-paths | 고칠 곳 없음. 반복 완화의 값은 손으로 맞춤 |
| a-star-search | 고칠 곳 없음. 어림값과 재가중 길이는 손으로 맞춤 |
| bidirectional-search | 고칠 곳 없음. 직관 절의 멈춤 조건과 μ 값은 손으로 맞춤 |
| fine-grained-complexity | 정리 이름에 붙은 제안자와 출처 없는 이름, 연도를 뺌 |
| 3sum | 제안자 문장 넷을 진술로 바꿈. k 개로 고정한 경우를 k-SUM 문서로 이음 |
| k-sum | 정리 이름의 제안자를 뺌. 출처 없는 알고리즘 이름을 시간으로 바꿈 |
| minimum-mean-cycle | 출처 없는 이름 문장을 최소 평균 순환 제거법 링크로 바꿈. D 표와 Karp 공식 값은 손으로 맞춤 |
| max-plus-algebra | 고칠 곳 없음. 출발 시각, 고유벡터, 주기는 손으로 맞춤 |
| omv-hypothesis | 제안자 문장과 연도를 빼고 각주를 가설에 붙임. 정리 이름의 제안자를 뺌 |
| subset-sum | 제안자 문장과 연도를 빼고 각주를 진술에 붙임. 배낭 암호를 이름 대신 초증가 수열의 성질로 설명 |
| bin-packing | 제안자 문장을 진술로 바꾸고 쓰지 않게 된 각주를 지움. 세 규칙의 상자 수는 손으로 맞춤 |
| identical-machine-scheduling | 제안자 문장을 진술로 바꿈. 목록 일정과 LPT 의 예는 손으로 맞춤 |
| flow-shop-scheduling | 제안자 문장 둘을 정리와 증명 문장으로 바꿈. 두 순서의 완료 시각과 하한은 손으로 맞춤 |
| job-shop-scheduling | 제안자 문장과 출처 없는 이름, 연도를 뺌. 두 일정의 완료 시각은 손으로 맞춤 |
| partition-problem | 제안자 문장과 21 개 문제 문장을 뺌. 탐욕 규칙과 차분법의 차는 손으로 맞춤 |
| three-partition-problem | 제안자 문장을 정리로 바꿈 |
| bourgain-embedding-theorem | 개요와 직관의 제안자 문장, 정리 이름의 제안자를 뺌. 네 점 고리의 좌표와 왜곡은 손으로 맞춤 |
| probabilistic-tree-embedding | 제안자 문장과 "처음" 이라는 역사 서술을 뺌 |
| point-location | 제안자 문장 셋을 진술로 바꿈. 질의점 둘의 판정은 손으로 맞춤 |
| randomized-complexity-classes | 제안자 문장과 연도를 빼고, 행렬곱 검증 절차를 이름과 비용으로 적음 |
| communication-complexity | 제안자 문장 다섯과 연도를 뺌. 지문 규칙의 오류 확률은 손으로 맞춤 |
| information-complexity | 제안자 문장 일곱을 진술로 바꾸고, 외부 정보 비용의 각주를 정의에 붙임 |
| karchmer-wigderson-theorem | 제안자 문장 둘을 진술로 바꿈. 직관 절의 대화는 손으로 맞춤 |
| khrapchenko-bound | 제안자 문장 둘과 "첫 예" 라는 역사 서술을 뺌 |
| formula-shrinkage | 제안자 문장을 진술로 바꿈. 직관 절의 잎 수는 손으로 맞춤 |
| log-rank-conjecture | 제안자 문장과 연도, 정리 이름의 제안자를 뺌 |
| approximate-rank | 제안자 문장 둘을 진술로 바꿈 |
| nisan-wigderson-generator | 제안자 문장과 연도, 출처 없는 이름을 뺌. 설계와 생성기 예는 손으로 맞춤 |
| easy-witness-lemma | 제안자 문장과 연도, 출처 없는 이름을 뺌. 증거 길이 예의 문장을 고침 |
| number-on-forehead | 제안자 문장 다섯을 진술로 바꾸고, 길이 n+1 규칙의 문장을 고침 |
| probabilistic-polynomial-time | 제안자 문장과 출처 없는 정리 이름을 뺌. NP 포함의 확률은 손으로 맞춤 |
| beigel-reingold-spielman-theorem | 제안자 문장 둘을 진술로 바꿈. P 와 R 의 값과 부호 근사는 손으로 맞춤 |
| query-to-communication-lifting | 탐색 문제 판본과 활용 두 줄의 제안자 문장을 진술로 바꿈 |
| trapezoidal-maps | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| traveling-salesman-problem | Christofides 알고리즘의 원어를 붙이고, 개선 근사와 PTAS 의 제안자 문장을 진술로, 각주 [^3] 의 출처 없는 1978 년 문장을 뺌 |
| treaps | 제안자와 연도 문장을 뺌. 각주는 다른 세 곳이 그대로 받침 |
| range-minimum-query | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| tree-automata | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| rabin-tree-theorem | 게임 증명과 선형순서 이론의 제안자 문장을 진술로 바꿈 |
| courcelle-theorem | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| tries | 제안자와 연도를 빼고 이름의 유래만 각주와 함께 남김 |
| aho-corasick | 발표 문장을 빼고 각주를 시간 진술에 붙임. 서지 검색 줄을 쓰임으로 바꿈 |
| suffix-arrays | 제안자와 연도 문장을 빼고 각주를 정의에 붙임. 선형 시간 구성의 제안자 문장을 진술로 바꿈 |
| burrows-wheeler-transform | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| suffix-automaton | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| clique-problem | NP-완전, Moon–Moser 한계, 축 정점 시간, 근사 하한 둘, 탐욕 클릭 물음의 제안자 문장을 진술로 바꾸고 각주를 각 진술에 붙임 |
| bron-kerbosch-algorithm | 발표 문장과 두 정리의 제안자 문구를 뺌. 각주는 진술에 남김 |
| planted-clique | 희소 주성분 분석 하한의 제안자 문장을 진술과 증명 방법으로 나눔 |
| turing-degrees | Post 문제 증명 앞의 출처 없는 연도와 이름 문장을 뺌 |
| arithmetical-hierarchy | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| analytical-hierarchy | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| arslanov-completeness-criterion | 정리와 동치 진술의 증명자와 연도를 뺌 |
| one-generic-sequences | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| two-satisfiability | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| union-find | 출처 없던 최적성 문장을 Wikipedia 로 다시 읽어 셀 탐색 모형의 하한으로 고치고 각주를 더함 |
| dynamic-connectivity | 출처 없던 하한 문장을 Pătraşcu–Demaine arXiv 로 다시 읽어 분할 상환 무작위 하한으로 고치고, 출처 없는 무작위 개선 문장을 뺌 |
| link-cut-trees | 정의 절의 고안자 문장을 빼고 활용의 제작 경위를 쓰임으로 바꿈 |
| universal-hashing | 출처 없는 이름과 연도 없음. 고칠 것 없음 |
| bloom-filters | 제안자와 연도를 빼고 각주를 정의에 붙임 |
| count-min-sketch | 제안자와 연도를 빼고 각주를 정의에 붙임 |
| ams-sketch | 정의와 높은 차수 모멘트 상하한의 제안자 문장을 진술로 바꿈 |
| hash-tables | 선형 탐사 기댓값의 계산자와 연도를 뺌 |
| consistent-hashing | 제안자 문장과 활용의 이름을 뺌, 옮겨지는 비율이 새 서버의 몫인 까닭, 최댓값이 곱으로 나뉘는 까닭, 지수분포 최댓값의 기댓값 H_n 의 유도를 넣음 |
| cuckoo-hashing | 제안자 문장을 뺌, 나무와 순환 하나인 성분에서 끝점을 고르는 방법을 풀어 씀, 적재율 1/2 이 n 과 r 의 무엇인지 적음 |
| cuckoo-filters | 제안자 문장을 뺌, b=4 에서 3 비트가 더해지는 까닭을 앞 절의 식으로 이음 |
| hyperloglog | 제안자 문장을 뺌, 추정값 식이 조화평균인 까닭, 12 킬로바이트의 계산을 넣음 |
| minhash | 제안자 문장을 뺌, 요약 길이 k 를 Hoeffding 식에서 푸는 단계와 예, n 의 정의를 넣음 |
| quotient-filter | 제안자 문장과 활용의 이름을 뺌, Bloom 필터와의 비트 수 비교를 계산으로 보임 |
| rabin-karp | 발표자 문장을 빼고, 각주가 받치지 않는 충돌 확률과 기대 시간의 각주를 개요의 정의로 옮김 |
| randomness-extractors | 강한 추출기 정의와 예를 문단으로 나눔 |
| valiant-vazirani | 증명자 문장과 근사 세기의 이름을 뺌, 정확히 하나가 남는 사건들이 배반인 까닭, NP=RP 귀결의 단측 오류 논증을 넣음 |
| approximate-counting | 상수배 근사의 두 부등식이 나오는 까닭을 블록과 문장으로 넣음 |
| toda-theorem | 증명자 문장을 뺌, 3m⁴+4m³ 이 법을 제곱으로 키우는 까닭과 인수분해, 합이 홀수인 r 의 수에 −1 을 곱한 것인 까닭, BPP 귀결의 까닭을 넣음 |
| van-emde-boas-trees | 발표자 문장을 뺌, 공간 점화식의 각 항이 무엇인지 적음 |
| vector-addition-systems | 도입자와 증명자, 연도 문장 여섯을 진술로 바꿈, 도달 불가능의 증거가 되는 반선형 집합을 풀어 씀 |
| convex-hull-algorithms | 제안자 문장 여섯을 진술로 바꿈, 대수적 계산 나무가 무엇인지, Jarvis 행진의 O(nh) 와 묶음 방법의 한 걸음 비용을 넣음 |
| bentley-ottmann | 제안자 문장 셋을 진술로 바꿈, O(n log n + k) 가 최적인 까닭을 문장으로 나눔 |
| delaunay-triangulation | 정의자 문장을 뺌, 원 내부가 평면 아래인 까닭을 부등식으로 이음 |
| fft | 증명자와 달성자 이름을 뺌, 주파수 솎음의 두 묶음을 식으로 적음 |
| lp-rounding | 증명자 문장 둘을 뺌, 반정수성의 증명을 극점의 정의로 풀어 씀, 집합 덮개 실패 확률의 합집합 상한을 넣음 |
| lp-type-problems | 제안자와 증명자 문장 셋을 진술로 바꾸고 각주 위치를 맞춤 |
| clarkson-algorithm | 저자 이름 문장 넷을 진술로 바꾸고 각주 위치를 맞춤, 두 번째 본문 링크를 뺌 |
| barvinok-algorithm | 각주 위치를 맞춤, 짧은 벡터를 평행체 안에서 찾는다고 고치고 연분수는 평면의 경우로 옮김 |
| interval-scheduling | 최적성 증명에 끝 시각 부등식을 넣음 |
| bairstow-method | 각주 위치를 맞춤, 수치는 다시 계산해 맞음 |
| durand-kerner-method | 수렴 거리 수치를 다시 계산해 고침, Newton 걸음과 같아지는 선형계를 풀어 씀 |
| aberth-method | 각주 위치를 맞춤, 도함수를 1 로 놓아도 되는 까닭을 넣음 |
| interval-arithmetic | 컴퓨터 증명 줄의 사람 이름을 뺌 |
| laguerre-method | 각주 위치를 맞춤, 삼차 수렴의 증명 요지를 흩어진 정도의 양으로 풀어 씀 |
| johnson-lindenstrauss-lemma | 수치와 합집합 상한을 다시 계산해 맞음, 고칠 것 없음 |
| pcp-theorem | 증명자 이름과 연도를 빼고 진술로 바꿈, 겹친 문장을 뺌, 조합적 증명의 반복 횟수를 넣음 |
| holant-problems | 저자 이름 문장 둘을 진술로 바꿈 |
| polygon-triangulation | 이름 괄호와 제안자 문장을 진술로 바꾸고 각주 위치를 맞춤, 쌍대 그래프가 트리인 까닭을 넣음 |
| art-gallery-theorem | 이름 괄호와 증명자 문장을 뺌, 하한이 3 의 배수가 아닌 n 에서도 나오는 방법을 넣음 |
| orthogonal-art-gallery-theorem | 이름 괄호를 뺌, 사각형 쌍대 그래프가 트리인 까닭을 넣음 |
| gaussian-quadrature | 두 번째 본문 링크를 뺌, 각주 위치와 목록의 빈 줄을 맞춤, 수치는 다시 확인해 맞음 |
| jenkins-traub-algorithm | 저자 이름 문장 셋을 진술로 바꾸고 각주 위치를 맞춤, 추정값과 오차 수치는 다시 계산해 맞음 |
| pratt-certificate | 증명자와 연도 문장, 표의 이름과 연도를 빼고 부류와 방법만 남김 |
| primal-dual-method | 저자 이름 문장 넷을 진술로 바꿈, 쉼표 앞 공백을 고침 |
| facility-location | 증명자 문장 다섯을 진술로 바꿈, 비용 계산을 문장으로 풀어 씀 |
| k-median | 증명자 문장 여섯과 처음으로 라는 연혁을 뺌, 5 배가 국소 탐색 정리의 p=1 경우임을 밝힘 |
| razborov-smolensky | 이름 괄호와 연혁 문장 둘을 진술로 바꿈 |
| reingold-theorem | 정리 이름 괄호와 발표 연혁을 빼고 진술에 각주를 붙임 |
| rotating-calipers | 제안자 문장을 쓰임 진술로 바꿈 |
| schonhage-strassen | 발표 연혁 세 문장을 진술로 바꿈 |
| shortest-vector-problem | 실수 계수에서 문제가 사라지는 이유를 밝히고 각주 자리를 고침 |
| negative-type-metrics | 판정과 반례의 인명을 빼고 활용 절에 근거 각주를 붙임 |
| sensitivity-theorem | 출처 없는 관계 표를 수식으로 바꾸고 인명과 연도를 뺌 |
| strassen-algorithm | 발표 연혁과 논문 제목 문장을 진술로 바꿈 |
| fast-multipole-method | 오차 상한 계산을 p 와 함께 적음 |
| quantum-circuits | 개요에서 직관 절과 겹치는 행렬 식을 뺌 |
| bell-inequality | 각도, 이길 확률, Tsirelson 전개를 확인함, 고칠 것 없음 |
| boson-sampling | 알고리즘 제안자 문장 둘과 실험 연도를 진술로 바꿈 |
| clifford-clifford-algorithm | 출력 배치 수와 무게 계산을 확인함, 고칠 것 없음 |
| density-matrix | 쓰기 전에 정의되지 않던 두 상태를 직관 절에서 정의하고 같은 섞음의 예를 식으로 밝힘 |
| deutsch-jozsa-algorithm | 오류 확률 1/1024 를 바로잡고 "첫 예" 연혁 표현을 뺌 |
| gaussian-boson-sampling | 실험 연도를 뺌, 압착 진공과 출력 확률 표는 다시 계산해 맞음 |
| grover-algorithm | 정리 뒤의 인명 괄호 셋을 뺌 |
| holevo-bound | 상호정보량과 고윳값을 확인함, 고칠 것 없음 |
| jordan-wigner-transformation | 풀이 제안자 문장을 진술로 바꿈 |
| bravyi-kitaev-transformation | 세 집합과 수 연산자 식을 확인함, 고칠 것 없음 |
| kitaev-chain | 바닥 상태를 바꾸는 연산의 위상을 밝힘, 두 모드 해밀토니언은 행렬로 계산해 맞음 |
| postselected-quantum-computation | Beigel–Reingold–Spielman 정리 문장의 제안자 이름을 빼고 출처를 증명 방법에 붙임 |
| iqp-circuits | 진폭 3/4 와 Clifford 경우를 확인함, 고칠 것 없음 |
| quantum-channels | Choi 행렬, Stinespring 확장, Bloch 벡터 변환을 확인함, 고칠 것 없음 |
| quantum-entanglement | NP-어려움의 정의 문장과 분리 가능 상태의 숨은 변수 설명을 고침, 등방 상태 고윳값 확인 |
| entanglement-distillation | 반복 규약 충실도 9/10, 0.988 과 해싱 하한 0.189 를 확인함, 고칠 것 없음 |
| entanglement-witness | Pauli 전개 뒤 겹친 "이다" 를 뺌, 부분 전치 증인 식 확인 |
| multipartite-entanglement | GHZ 안정자 문장을 고침, W 축소 상태의 부분 전치 고윳값 확인 |
| monogamy-of-entanglement | X 상태 공존도와 W 상태 등호를 확인함, 고칠 것 없음 |
| entanglement-of-formation | 가법성 문단의 이름 문장을 진술로 바꾸고 통로를 양자 채널로 맞춤, C=p 확인 |
| quantum-error-correction | 거리 정의 문장, 정정 능력의 무게 문장, Singleton 한계의 출처, 토러스 부호 앞 이름을 고침 |
| gottesman-knill | CNOT 이 표의 네 열에 걸린다는 것을 밝힘, SXS† 와 TXT† 확인 |
| quantum-key-distribution | BB84 와 얽힘 기반 규약 앞의 제안자 이름과 연도를 뺌 |
| mutually-unbiased-bases | ⟨+i\|+⟩ 를 (1−i)/2 로 바로잡음, Gauss 합 문장을 합의 절댓값으로 고침 |
| entropic-uncertainty | 약한 하한 문장의 이름을 빼고, 키 비율을 1 − 2h(e) 로 바로잡음 |
| quantum-phase-estimation | 반복형 방법 앞의 이름을 뺌, φ = 1/3 확률 0.70 과 성공 확률 하한 확인 |
| quantum-query-complexity | 충돌 문제 문장을 진술로 바꿈 |
| quantum-state-discrimination | 최적 측정의 고유벡터가 ρ − σ 의 것임을 밝힘, 대각합 거리와 π/8 기저 확인 |
| quantum-teleportation | Bell 측정 대응과 11 결과의 보정을 확인함, 고칠 것 없음 |
| magic-state-distillation | 15 대 1 절차 앞의 이름을 뺌, 35ε³ 와 두 단계 오류율 확인 |
| measurement-based-quantum-computation | 한 비트 순간이동과 부산물 교환 관계를 확인함, 고칠 것 없음 |
| local-complementation | 정리 뒤의 "같은 논문은 보였다" 와 정점 부분 그래프의 도입자 문장을 진술로 바꿈, 직관 절의 Clifford 변환 확인 |
| quantum-walks | Szegedy 걸음 앞의 이름을 뺌, 세 걸음 진폭은 node 로 다시 계산해 맞음 |
| random-circuit-sampling | 실험 연도와 "제안되었다" 를 뺌, Σp² = 0.365 확인 |
| shor-algorithm | Q = 4 변환과 N = 15 측정값을 확인함, 고칠 것 없음 |
| simon-algorithm | 오라클 분리와 Shor 알고리즘 문장의 이름을 진술로 바꿈 |
| hidden-subgroup-problem | 유일 최단벡터 문제의 환원 문장을 진술로 바꿈 |
| toric-code | 검사 연산자와 [[2L², 2, L]] 매개변수를 확인함, 고칠 것 없음 |
| torontonian | 이름으로 시작하는 두 문장을 진술로 바꿈, Tor B = 1/3 과 클릭 확률 1/4 확인 |
| uhlmann-theorem | "행렬식으로 바꿔" 를 제곱근과 대각합으로 바로잡음 |
| hamiltonian-simulation | 제안자 문장 넷을 진술로 바꿈, Trotter 표와 2차 공식 오차는 node 로 다시 계산해 맞음 |
| adiabatic-quantum-computation | 질의 수를 같은 차수의 시간으로, QAOA 를 각도를 특정하게 고른 경우로 고침, 출처 초록에 없는 정확 덮개 문제를 뺌, 표의 확률은 맞음 |
| harrow-hassidim-lloyd | 고윳값 오차를 절대 오차 ε/κ 로 고침(내용 오류), 공액기울기법 비교를 일반 Hermite 행렬의 κ 로 고치고 조건수 정의를 정함, 각주 없던 인명 문장과 제안 경위 문장을 고침 |
| local-hamiltonian-problem | 2-국소 분류를 출처대로 MA 대신 P, NP 완전, 횡자기장 Ising 동치, QMA 완전으로 고침(내용 오류), NLTS 조건을 바닥 에너지 기준으로, 위상 추정과 변분 풀이의 가정을 가름, 각주 없는 경위 문장을 뺌 |
| quantum-signal-processing | Jacobi–Anger 근사를 cos(αtx) 와 차수 O(αt) 로 고침(내용 오류), qubitization 의 2 차원 불변 부분공간을 밝힘, 필요충분조건에 STOC 2019 각주를 더함 |
| unique-games | Majority is Stablest 진술에 평균 0 과 영향력 조건과 한계식을 넣음, 간극 차이를 비율로, 최대 절단 간극을 Khot 2002 의 결과로 적은 문장을 고침(내용 오류 셋), 각주 없는 인명과 연도와 경위 문장 여섯을 고침 |
| raghavendra-theorem | 첫 문장에 유일게임 추측 조건을 넣음, 벡터를 변수와 값의 쌍마다 두도록 고침, 계산 시간이 Λ 에도 의존함을 밝힘 |
| unrelated-machine-scheduling | 3/2 하한에 기계 수가 입력이고 P≠NP 라는 조건을 넣음, 이분 탐색을 정수 T 위로 고침 |
| berlekamp-massey | 길이 하한에 쌍이 s_N 에서 틀린다는 조건을 넣음, 증명 요지의 C 로 s_N 을 쓴다는 오류와 생성함수 x/(1−x−x²) 를 고침, 확장 유클리드와의 일치 조건을 밝힘 |
| bernoulli-method | 점화식이 계수의 부호를 바꾼 것임을 고침, 정리에 근이 서로 다르다는 가정, 작은 근의 a₀ 나눗셈, 선형 수렴의 비를 밝힘. 예시 수열과 몫은 맞음 |
| linear-feedback-shift-registers | Gold 부호가 위성을 가르는 것은 상호상관이라고 고침(내용 오류), 주기 6 의 근거를 위수로 적음, "닿는다" 와 피동을 고침 |
| variational-quantum-eigensolver | 이동 규칙에 매개변수가 게이트 하나에만 든다는 조건을 넣음, 위상 추정의 U 를 e^{−iHt} 로, 위쪽 어림을 정확한 기댓값의 말로 좁히고 표본 오차를 밝힘 |
| quantum-approximate-optimization | 국소성의 의존 범위를 거리 p−1 안의 꼭짓점에 닿는 변으로 고침(내용 오류), 깊이 상한의 상수가 d 에 의존함을 밝히고 의인화 문장을 고침. 정사각형 예는 상태벡터로 맞음 |
| vehicle-routing-problem | 하한 절에 삼각부등식 가정을 넣음(내용 오류), 거리표를 도로 거리로 밝힘, 최적성 논증에 혼자 도는 고객의 경우를 넣음, 가격 문제를 한 번씩 들르는 환산 비용 최소 경로로 고침 |
| vertex-cover | 각주 없는 Karp 21 문제 문장을 뺌, 2k 커널에 가중치 1 조건, 분기 시간을 O(2ᵏ(n+m)) 로 고침 |
| independent-set | Kneser 그래프에 n ≥ 2k 조건(내용 오류), Ramsey 수 정의를 고침(내용 오류), 탐욕 논증의 "커진다" 를 고침, 각주 없는 인명을 뺌 |
| vincent-collins-akritas | 원 둘 정리 증명 요지의 틀린 논증을 반례와 함께 고침(내용 오류), 중근 문장에 가운데 점 예외를 넣음, 실근으로 밝힘. 예시 계수열은 맞음 |
| voronoi-diagrams | 유계 아닌 영역을 볼록 껍질 경계 위의 사이트로 고침(내용 오류), 교집합의 내부, Delaunay 동치의 일반 위치 조건, 해변선 문장, 하한의 계산 모형을 고침 |
| apollonius-diagrams | 원 안의 점의 가중 거리, 접하는 원의 r > 0 조건(내용 오류), 해변선 호가 포물선이라는 것(내용 오류), 경계 곡선의 범위를 고침, 각주 없는 "고대의" 와 이름 유래를 뺌 |
| farthest-point-voronoi-diagrams | 증명 요지에 순볼록을 써서 빈틈을 메움, 방향 문장을 고침, 출처가 받치지 못하는 Welzl, Megiddo 시기 문장을 빼고 1-중심 문제를 정의함 |
| medial-axis | 가운데 선 전체가 아니라 양 끝에서 1 이상 떨어진 부분이라고 고침, 모서리 점을 뺌, 가지치기 기준을 예와 맞게 넓이 변화로 고침 |
| power-diagrams | 가중치 유일성에 연결과 양의 밀도 조건을 넣음(내용 오류), 질량과 기호 pow 의 가중치를 정의함, 정규 삼각분할과 멱 도형의 대응을 적음, 문장을 받치지 못하는 각주 둘을 정리함 |
| straight-skeleton | 평행한 변이 겹친 선분을 정의에 넣음(내용 오류), 의사코드가 낡은 힙 항목을 버리게 고침(내용 오류), 퇴화 사건, 나무 구조의 근거, 오프셋 문장을 고침 |
| walsh-hadamard-transform | 곱의 일차결합, 4 로 나누는 이유(직교성), 번호와 비트의 범위, Kronecker 곱 규칙을 적음, FJLT 각주가 받치는 것을 희소 사영으로 고침, 출처 없는 영상 부호화 경위를 뺌 |
| wang-tiles | 도미노 문제 문장을 나누고 콤팩트성을 가리킴, 나무의 뿌리, 열거 가능의 원어, Berger 문장에 각주를 달고 출처 없는 Kahr–Moore–Wang, Hanf–Myers 경위를 뺌 |
| operator-scaling | 용량 하한을 log(1/cap) 의 다항식으로 고침(내용 오류), L 단계의 배수가 R 단계 뒤에만 1 이상임을 밝힘(내용 오류), E_jk 와 노름을 정의함, Edmonds 각주를 나눔, Bapat 추측 이름 대신 하한을 적음 |
| edmonds-problem | Hall 조건이 깨지는 쪽을 오른쪽 정점 집합으로 고침(내용 오류), 직관 예의 줄어드는 부분공간을 span(e₂) 로 고침(내용 오류), 2, 3 차원 경우와 행렬식 단계, 상수항의 x₀ 를 더함 |
| pi01-classes | 나무 구성에서 0 이면 부정을 넣게 고침(내용 오류), 효과적으로 닫힌 집합의 조건을 계산가능한 나무로 고침(내용 오류), 접두사 규칙, W_e, 저차 기저 정리의 콤팩트성과 0′ 계산 단계를 더함 |
| martin-lof-randomness | Schnorr 정리 증명을 Kraft 부등식으로 고침(내용 오류), 무작위 수열의 복잡도를 n−c 하한으로 고침(내용 오류), 계산 가능한 수열의 검정, 보편 검정의 자르기, Ω 증명 단계, 압축 한계 문장을 고침 |
| pa-degrees | Scott 집합에 비어 있지 않다는 조건을 넣음(내용 오류), 기저 정리가 옮겨지는 성질을 아래로 닫힌 것으로 좁힘, 저차 원소의 단계, 기호 정의, 나무 기호 겹침을 고침 |
| schnorr-randomness | 개요의 측도론 정리 범위를 좁힘(내용 오류), Ville 부등식과 둘째 포함의 근거, Schnorr 와 Wang 구성의 각주를 나눔, 계산 가능한 원소 고르기 단계, martingale 예를 고침 |
| kurtz-randomness | Schnorr 검정의 측도 계산 조건을 넣음, 측도 계산 단계와 측도의 연속성 단계, 원기둥과 균등측도 정의, 1-일반 수열을 근거로 붙임, martingale 특징의 비유를 식으로 바꿈 |
| van-lambalgen-theorem | Schnorr 판에서 실패하는 방향을 첫째에서 둘째로 바로잡음(내용 오류, Miyabe–Rute 논문으로 확인), 읽지 않은 Yu 각주를 Miyabe–Rute 로 바꿈, Solovay 검정 단계, 중복 링크 제거 |
| ville-theorem | 비율이 위에서 1/2 로 다가감(내용 오류), 집단 정의에 부분열이 무한하다는 조건, 출처 없는 von Mises, Wald, Church 경위 삭제, martingale 기호와 예, 제1종 오류 |
| sic-povm | 정의에 대칭 조건을 넣음, Pauli 행렬과 겹침, 켤레 전치, 플러스 상태 정의, 복원식의 합이 0 인 단계, Gram 행렬 고윳값과 마지막 단계 |
| complex-projective-designs | Pauli X, 내적, 켤레 전치 정의, x 제곱 평균의 근거, 틀 퍼텐셜 항 계산을 풀어 씀, 부분 대각합 식에 대각합 1 조건과 SWAP 단계, 통로를 양자 채널로 |
| randomized-benchmarking | 충실도 식은 오류 채널이 탈분극일 때만 맞음(내용 오류), A, B 는 m 에 의존하지 않는다로 고침, D_j 로 다시 쓰는 증명 단계, X 게이트와 제곱 누적 근사, 비틀기 원어, d=2ⁿ 과 Clifford 군 정의 |
| wiedemann-algorithm | 이산로그 선형대수를 소수 ℓ 의 체 위로 고침(내용 오류), 행렬식 계산의 D 나누기, 출처 없는 RSA-768 문장 삭제, 본문과 의사코드 어긋남, w 와 수열 최소다항식 정의, 최소다항식 근거 |
| williams-theorem | 법이 서로 다른 두 소수로 나누어떨어질 때로 고침(내용 오류), 시간 계층 모순의 가정, 무제한 팬인, 출처 없는 Yao 삭제, 직관과 정리의 시간 맞춤, 간결한 환원과 대칭 함수 정의 |
| wythoff-game | Zeckendorf 조건을 이웃하지 않는 Fibonacci 수로(내용 오류), 직관의 틀린 두 문장(내용 오류), 최선의 수 조건, mex 정의, 분할 단계와 무리수 조건 |
| generalized-wythoff-game | 가법적 주기를 t=1 로 범위를 밝힘, 한 무더기만 줄이는 경우와 분할 단계, 차가 2 씩 커지는 이유, mex 와 주기 p 정의, 활용 문장 |
| xor-games | 비를 실 Grothendieck 상수로 밝힘, 승패가 질문의 짝에도 달림, 관측량을 P, Q 로 바꿔 놀이 행렬과 가름, 부분공간 차원 단계와 전치 단계, 부호 0 칸, 국소 등거리 변환 조건 |
| y-fast-tries | 조회 횟수를 많아야 5 번으로(내용 오류), 대표를 경계값으로 두고 나누고 합칠 때만 바꾸는 규칙과 분할상환 크기 논증(내용 오류), n 과 log u 비교 방향(내용 오류), 다음 원소 찾기를 기대 시간으로, n, u, 다음 원소 정의 |
| yao-minimax-principle | Markov 단계 뒤의 계수를 바로잡음(내용 오류), 입력마다의 오류를 μ 로 평균하는 단계 |
| hardcore-lemma | 개요의 가정 방향을 바로잡음(내용 오류), 직관의 두 모양과 회로 크기 비율, Hoeffding 으로 t 를 정하는 단계와 다수결 크기, 집합판의 집중 단계, 출처 없는 Impagliazzo–Wigderson 경위를 내용으로 바꿈, 각주 자리, XOR 정의를 앞으로 |
| z-algorithm | 비교 없이 넘어가는 조건(내용 오류), 비교 루프의 n 경계, r 이 늘어나는 논증, 반열린 구간 풀이, m 정의 |
| manacher-algorithm | 자리 4 에서도 비교 한 번이 든다는 것(내용 오류), 새 회문은 많아야 하나, 끼운 문자열에서 원래 길이를 읽는 법과 aab 예, 회문 접두사 판정을 끼운 문자열로 |
| hyperarithmetical-hierarchy | 극한 조항을 표기 순서로 바로잡음(내용 오류), 표기 순서 정의, 층을 가장 작은 서수로 |
| parity-games | 되풀이 호출 깊이 논증을 바로잡음(내용 오류), 끌개 전략을 먼저 더해진 칸으로(내용 오류), 전략이 화살표를 따르는 조건, 판 첨자, 문체 |
| buchi-landweber-theorem | 우선순위 0 과 가장 큰 우선순위 규약을 밝힘, 결정적 패리티 변환 경로, 0번과 1번, o 와 m0 정의, 출처 없는 Rabin 경위 삭제 |
| sigma11-boundedness | 증명을 계산가능한 나무의 번호 집합으로 바로잡음(내용 오류), 귀류 가정을 이상으로(내용 오류), 조각 수를 ω1CK 와 ω1 으로 가름(내용 오류), 정규형과 반박되지 않은 근사, 기호 정의, 닿는다 표현 |

## 남긴 문제

없음.
