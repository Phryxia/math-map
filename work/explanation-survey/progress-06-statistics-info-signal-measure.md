# 진행 06-statistics-info-signal-measure

상태: 끝. 끝낸 문서 279 / 279. 다음은 07-linear-functional 묶음이다.

순서는 `node dev/graph.mjs topo` 에서 이 묶음 문서만 뽑은 순서다. GitHub 렌더 검사는 12-12 아이겐 지시로 돌리지 않는다.

## 끝낸 문서

| id | 고친 요지 |
| - | - |
| information-theory-overview | 긴 인라인 합을 말로 풀고, 견주기 문장과 관계 표현 고침 |
| measure-theory-overview | 연결 설명의 와의, 에서의, 로서의, 자리, 붙 고침, 피동 고침 |
| entropy | 합 범위를 말로 옮기고 블록마다 다음 문장으로 소개, qquad 와 text 제거, 인라인 frac 고침, 각주 위치 |
| hill-numbers | 정의 블록의 범위를 말로 옮기고 인라인 합을 말이나 블록으로, Rényi 견주기 제목, 연못 엔트로피 1.494 와 4.46 확인 |
| renyi-entropy | 인라인 frac 과 합을 말이나 블록으로, 다음과 같다와 다음이 성립 고침, Rényi 발산과 가법성을 블록으로 |
| signal-processing-overview | 이어 붙여 고침 |
| simpson-paradox | text 와 quad, qquad 제거, 정의 두 부등식을 한 블록으로, 다음 문장 고침, 각주 위치, 이름을 지었다로, 표준화 성공률 0.833 과 0.779 확인 |
| source-coding | 합 범위를 말로, 블록 뒤 이다 고침, tfrac 고침, 닿, 붙 고침, Huffman 묶음 길이 0.645 확인 |
| arithmetic-coding | 갱신식 qquad 를 gathered 로, 인라인 frac 과 곱을 말로, 증명 요지 고침, L=4 와 9/16 확인 |
| lempel-ziv | 붙, 자리 고침, 쌍과 Ziv 부등식을 블록으로, 증명 요지 두 곳, 구절 분해 확인 |
| statistics-overview | 연결 설명의 와의, 에서의, 자리, 붙, 닿 고침 |
| huffman-coding | Kraft 블록을 gathered 와 소개 문장으로, 자리, 붙 고침, 증명 요지, 부호 0,10,110,1111,1110 과 H 1.9772 확인 |
| maximum-parsimony | 자리를 서열 위치로, 붙 고침, cases 의 text 와 quad 제거, 다음과 같다, 증명 요지 고침 |
| measure | 인라인 합을 말로, 위로의 사영, 각주 위치 고침 |
| cantor-set | aligned 와 tfrac 을 gathered 와 빗금으로, 합 범위를 말로, 자리, 와의 거리, 증명 요지 두 곳, F(1/4)=1/3 과 빠진 길이 합 1 확인 |
| caratheodory-extension | 정의 블록의 범위를 말로, 인라인 합 고침, 증명 요지 세 곳, 피동, 각주 위치 |
| dynkin-system | text 하이픈 제거, 에서의, 와의 관계 제목 두 곳, 증명 요지 세 곳, 피동, 각주 위치 |
| hausdorff-dimension | quad 와 text 블록을 말로, 붙, 에서의, 와의 제목 두 곳, 증명 요지 세 곳, 긴 인라인 식 고침, 각주 위치, 질량 분포 하한 1/2 확인 |
| kakeya-needle-problem | 각주 위치 다섯 곳, 증명 요지 두 곳, 삼각근 넓이 π/8 과 정삼각형 1/√3 확인 |
| measurable-functions | 인라인 frac 고침, 정의와 단순함수 근사를 블록으로, text 제거, 블록 뒤 문장 고침, 와의 제목, 각주 위치 |
| lebesgue-integral | 단순함수 적분과 일반 적분의 범위를 말로, 인라인 합 고침, 기울어진 1 수정, qquad 제거, 와의 제목, (n-1)/(2n) 확인 |
| measure-category-decomposition | 반지름을 식에 맞춰 2^(-n-k) 로 고침, 측도 2^(1-k) 이하 확인, 붙 고침, 합집합 범위를 말로, 피동 두 곳 |
| monotone-convergence | 기울어진 첨자 고침, 인라인 frac 적분을 말로, 다음 문장 고침, 급수 범위를 말로, 에서의 제목, qquad 제거, 피동 |
| fatou-lemma | 다음 문장 고침, 확률 꼴을 블록으로, 에서의 제목 둘, 기울어진 첨자 고침, 조여진다 고침, 각주 위치 |
| dominated-convergence | 진술 블록 앞에 소개 문장, qquad 를 gathered 로, 블록 뒤 문장 고침, 인라인 급수를 말로, 에서의 고침, 피동, 각주 위치 |
| product-measure | 기울어진 첨자 아홉 곳, qquad 를 gathered 로, 긴 인라인 식을 블록이나 말로, text 제거, 와의 제목, 증명 요지 두 곳, 각주 위치 |
| fubini-tonelli | 한 줄 블록을 나눠 쓰고 소개 문장, qquad 와 tfrac 제거, 인라인 적분식을 말로, 에서의 제목, 붙 고침, 증명 요지 두 곳, π/4 와 1/6, 1/4 확인 |
| cavalieri-principle | 기울어진 첨자 일곱 곳, 두 진술을 나눠 소개, 잘라 붙이기와 자리 고침, 증명 요지 두 곳, Sh/3 과 2πr³/3 확인 |
| pushforward-measure | 긴 집합 식을 말로, 가법성 식을 범위 없는 합으로, 모든 식에 소개 문장, 첨자 앞 괄호와 text 고침 |
| radon-nikodym | 확률 적분을 말로, Lebesgue 분해 조건을 말로 먼저, 견주기 제목 둘, 중요도 표집 문단 위치, 첨자 고침 |
| change-of-measure | 빠진 밀도비 식 exp(8−4x) 추가, 증명 요지, 범위 없는 합, 가중치 3 과 0.6, 4.5, 1/3 과 5/3 확인 |
| contiguity | 다음과 같다, 첨자, 에서의, 피동 고침, 수치 확인 |
| bayesian-inference | 소개 문장, underbrace 와 분수 고침, 측도론과 빈도주의 제목, 0.023/0.298/0.679, 0.113, 구간 0.390~0.891 확인 |
| horvitz-thompson-estimator | 합을 말로, qquad 를 gathered 로, 불편성 식, 114 와 4200 과 933 확인 |
| hansen-hurwitz-estimator | 합을 말로, 범위 없는 합, 비복원 설계와 견주기, 933.3 과 466.7 과 711 확인 |
| kl-divergence | underbrace 식을 교차 엔트로피와 엔트로피의 차로, 목록 안 식을 문단으로, 0.531 과 0.266 과 Bernoulli 값 확인 |
| kelly-criterion | qquad 를 gathered 로, 긴 인라인을 식으로, 증명 요지, 견주기 제목, g(0.2)≈0.020 과 0.4 확인 |
| ergodic-theorem | 범위 없는 합, tfrac 을 빗금으로, 증명 요지 두 곳, Gauss 측도를 말로, 회전 예시 값 확인 |
| kac-lemma | 밑줄 이스케이프, 범위 없는 합, 인라인 분수를 빗금과 말로, 증명 요지, 각주 위치, 날짜 예시 값 확인 |
| kingman-subadditive-ergodic | 식 도입 문장, 인라인 합을 말로, 증명 요지, 대각 행렬 예시 값 확인, 줄 앞 공백 |
| mixing | 식 도입 문장, tfrac, Cesàro 합 범위를 말로, 자리 표현, 1/8 값 확인 |
| bakers-map | quad 와 aligned 를 gathered 로, 자리 표현, 견주기 제목 셋, 피동, 예시 값 확인 |
| chacon-transformation | 밑줄 이스케이프 전부, qquad, 폭의 합을 빗금으로, 증명 요지, 폭 1/3 과 2/27 확인 |
| kolmogorov-sinai-entropy | 대괄호, 합과 결합의 범위를 말로, 인라인 log 분수 두 곳 |
| bernoulli-shift | 자리 표현, qquad 식을 gathered 로, 범위 없는 합, 주사위 예시 바로잡기, 피동 |
| k-automorphisms | qquad 식을 세 줄 gathered 로, 강혼합 요지, 지시함수 표기, 어제를 내일로 바로잡기 |
| multiple-imputation | qquad 식을 gathered 로, 로부터의, 효율 0.92 와 T 값 확인 |
| mutual-information-estimation | 범위 없는 합 둘, 인라인 log 분수를 말로, 에서의, 증명 요지, 각주 위치, 예시 값 확인 |
| odometer | 자리를 숫자와 위치로, 인라인 합을 말로, Kac 적분을 말로, 다음 식 도입, 피동 |
| oseledets-theorem | 식 도입 문장 셋, GL 밑줄, 증명 요지, 범위 없는 합, 인라인 분수를 말로, 각주 위치 |
| pesin-entropy-formula | 인라인 분수를 빗금으로, 범위 없는 합, 증명 요지, 점측도 밑줄, 에서의, 각주 위치 |
| interval-exchange-transformations | 합 두 개를 a_i 와 b_i 로 풀기, 밑줄 이스케이프, 붙이다를 잇다로, 자리 표현, 긴 인라인 구간을 말로 |
| rate-distortion-theory | qquad 두 곳을 gathered 로, 범위 없는 합, 인라인 분수를 빗금으로, 닿다, 식 뒤 조사 줄, 값 확인 |
| information-bottleneck | qquad 를 gathered 로, 범위 없는 합, 밑줄 이스케이프, 과의 제목, 닿다, 피동 |
| quantization | qquad 두 곳을 gathered 로, 인라인 분수를 빗금으로, 과의 제목, 덧붙이다, 1/192 와 0.72 확인 |
| ratio-estimator | qquad 두 곳, 범위 없는 합, 인라인 합을 말로, tfrac, 과의 제목, 예시 값 전부 다시 계산 |
| rokhlin-lemma | 증명 요지, 밑줄 이스케이프, 범위 없는 합, 자리 표현, 피동, 표 값 확인 |
| krieger-generator-theorem | 밑줄 이스케이프, 증명 요지, 로의 제목, 피동 셋, 각주 위치 |
| rule-of-succession | 다음이, 증명 첫 문장, 후회 식 gathered, 인라인 frac, 각주 위치 |
| good-turing-estimator | 다음과 같다, qquad, 범위 없는 합, 인라인 합을 말로, 에서의와 과의 제목, 피동, 예시 값 확인 |
| chao1-estimator | 밑줄 이스케이프 넷, 범위 없는 합, 긴 인라인 부등식을 블록으로, 다음을, 블록 뒤 조사 |
| rarefaction | 밑줄 이스케이프, 범위 없는 합, 에서의 둘, 끝 기울기 이유 한 문장, 예시 값 확인 |
| salem-singular-function | 자리를 숫자로, qquad, 인라인 합을 말로, 증명 요지, 와의 제목, 피동 |
| signed-measures | 밑줄 이스케이프, qquad 둘, text 와 범위 있는 합, 맨 대괄호, 인라인 frac, 인라인 합, 증명 요지, 피동 |
| steinhaus-theorem | 밑줄 이스케이프, 증명 요지, 과의, 각주 위치 셋, 긴 인라인 식 |
| stratified-sampling | 밑줄 이스케이프, tfrac, 범위 있는 합 여럿, 인라인 합을 말로, 다음을, 다음과 같다, 예시 값 확인 |
| cluster-sampling | qquad 둘, tfrac 둘, 인라인 합을 말로, 다음을, 다음과 같다, 예시 값 확인 |
| double-sampling | 과의, 자리, 다음과 같다 셋, 다음을, 인라인 합, 긴 인라인 식을 블록으로, 예시 값 확인 |
| strong-measure-zero | 이스케이프 밑줄, 합집합 범위를 말로, 와의 제목, 각주 위치, 증명 끝 기호 |
| galvin-mycielski-solovay | 이스케이프 밑줄, 합집합 범위를 말로, 자리, 와의, 긴 인라인 합집합, 각주 위치, 요지 |
| systematic-sampling | 블록 합 범위를 말로, 와의, 아래첨자 이름 바꾸기, 예시 값 확인 |
| haar-measure | 자리 둘, 인라인 frac 셋, 인라인 합, 다음을, 이스케이프 밑줄, 긴 인라인 집합, 요지 둘, 블록 뒤 조사, 수동태 |
| arnold-cat-map | 이스케이프 밑줄, qquad 둘, 요지, 붙 둘, 과의, 다음이, 다음과 같다 둘, 긴 인라인 식 셋 |
| backdoor-criterion | 블록 곱과 합 범위를 말로, 인라인 곱과 합, 요지, 다음과 같다 둘, 다음이 둘, 수동태 |
| do-calculus | 이스케이프 밑줄, d 분리 표기를 말로, aligned, 요지, 닿 둘, 다음과 같다 둘, 다음이 넷, 각주 위치, 긴 인라인 식, 예시 값 확인 |
| c-components | 이스케이프 밑줄, 블록 곱과 합 범위를 말로, 요지, 다음과 같다, 다음이, 긴 인라인 식 넷, 수동태 |
| propensity-score | qquad, text, 다음을 둘, 블록 합 범위를 말로, 긴 인라인 식 넷, 다음과 같다, 예시 값 확인 |
| transportability | 이스케이프 밑줄, d 분리 표기를 말로, 블록 합 범위를 말로, 요지, 다음과 같다 둘, 다음이 둘, 긴 인라인 식, 예시 값 확인 |
| loeb-measure | 대괄호, qquad 블록 정리, 긴 인라인 식을 말로, 합집합 범위를 말로, 인용 마침표, 요지, ∎ 삭제, 에서의 |
| iterated-function-systems | qquad 를 gathered 로, 축약 부등식 블록으로, 합집합과 합 범위를 말로, 요지, 인용 마침표, 자릿수열, 붙 |
| koch-curve | 이스케이프 밑줄, aligned 를 gathered 로, 자리, 붙, Hölder 부등식 말로, 넓이 합 범위를 말로, 닿, 인용 마침표, 넓이 8/5 확인 |
| sierpinski-carpet | 이스케이프 밑줄, 피동 둘, 붙은 칸, 자리 넷, 인용 마침표 둘 |
| sierpinski-triangle | 이스케이프 밑줄, qquad 블록, 긴 인라인 점 표기, 다음과 같다, 블록 합 범위를 말로, 자리 넷, 과의, 블록 뒤 빈 줄, 인용 마침표 둘 |
| egorov-theorem | 대괄호, tfrac, 블록 합집합 범위를 말로, 블록 뒤 조사, 에서의, 로부터의, 과의, 긴 인라인 식, 인라인 합집합 |
| lusin-theorem | 대괄호, 이스케이프 밑줄, 긴 인라인 측도 식을 말로, 자리 |
| uniform-integrability | 이스케이프 밑줄, qquad 블록을 gathered 로, text 를 말로, 블록 뒤 조사, 다음을, 요지 둘, 에서의 셋, 과의, 목록 안 블록을 문단으로, 인라인 frac, 대괄호, 인용 마침표 |
| nelson-aalen-estimator | qquad 둘을 gathered 로, 블록 합과 곱 범위를 말로, 다음과 같다, 다음을, 다음이 둘, 자리, 긴 인라인 식, tfrac, 피동, 예시 값 확인 |
| kaplan-meier-estimator | 블록 곱과 합 범위를 말로, 인라인 곱을 블록으로, 다음이 셋, 다음과 같다 둘, Greenwood 값 확인 |
| competing-risks | 다음과 같다, tfrac, qquad 를 gathered 로, 긴 인라인 식을 블록과 말로, 블록 합 범위를 말로, 자리, 피동, 예시 값 확인 |
| universal-portfolio | 인라인 분수, 블록 곱 범위를 말로, 긴 인라인 식을 블록으로, square 기호 삭제, 증명의 요지, 각주 위치, 예시 값 확인 |
| furstenberg-multiple-recurrence | 블록 합 범위를 말로, 긴 교집합과 합집합을 말로, tfrac, 증명의 요지, 자리, 피동 |
| glivenko-cantelli | 한 줄 블록을 여러 줄로, 블록 소개, 밑줄 이스케이프, 에서의, 붙인, 자리, DKW 문장 정리, 피동, 예시 값 확인 |
| channel-coding | 자리 넷, 긴 인라인 식을 블록으로, 블록 곱 범위를 말로, qquad 를 gathered 로, text 와 tfrac, 다음과 같다, 다음이, 피동, 반복 부호 값 확인 |
| golay-codes | 밑줄 이스케이프, 닿는, 자리 다섯, 붙인 셋, 다음과 같다, 긴 인라인 식을 블록으로, 증명의 요지, 피동, 다항식과 위수 확인 |
| bounded-variation | tfrac, 블록 합 범위를 말로, text 블록을 기호로, 증명의 요지 둘, 다음이 셋, 에서의 둘, 긴 인라인 적분을 블록으로, 피동 |
| analytic-signal | 인라인 frac, tfrac, aligned 를 gathered 로, 다음과 같다, 다음이, 닿는 자리, 밑줄 이스케이프, 증명의 요지, 다음 식으로 정해지는 |
| discrete-cosine-transform | 블록 합 범위와 qquad 를 말로, 블록 소개, 인라인 frac 을 블록으로, 이어 붙인, 자리, 밑줄 이스케이프, 증명의 요지, DCT 값과 거울 등식 확인 |
| lebesgue-differentiation | 밑줄 이스케이프, 블록 뒤 이므로, 다음이 넷, 블록 합과 합집합 범위를 말로, 증명의 요지 둘, 에서의, 피동 |
| approximate-derivative | 인라인 합과 합집합을 말로, 밑줄 이스케이프, 와의 제목, 에서의, 증명의 요지, 블록 뒤 문장, 각주 앞 빈 줄 |
| delsarte-lp-bound | 자리, char35 를 절댓값으로, 인라인 합을 블록으로, 인라인 frac, text 와 quad 블록을 둘로 나누고 제약은 말로, tfrac, 피동, 8/3 확인 |
| luzin-n-property | 정의 블록 소개, 증명의 요지, 다음이 |
| macwilliams-identity | 행렬 블록 소개, 밑줄 이스케이프, 블록 합과 곱 범위, 인라인 정의를 블록으로, 붙인, 해밍 쌍대와 자기쌍대 불변 확인 |
| calibration-estimator | 인라인 합을 블록과 말로, aligned 와 qquad 를 gathered 로, 다음과 같다, 붙여, 수치 확인 |
| maximum-likelihood | qquad 를 gathered 로, argmax 블록, 밑줄 이스케이프, 다음을, 증명의 요지 둘, 블록 합 범위, 그 자리에, 과의 제목, 피동 |
| bradley-terry-model | 다음과 같다 셋, 인라인 frac 과 긴 식을 말로, 인라인 합, 블록 합 범위, 닿을, 붙인, 자리, 각주 위치 |
| em-algorithm | tfrac, qquad 셋을 gathered 로, 블록 합 범위, 인라인 합, 밑줄 이스케이프, 다음과 같다, argmax, 에서의 제목 둘, 닿는다, 자리, 첫 반복 수치 확인 |
| exponential-families | 블록 뒤 를 와 이다 여섯, text 와 quad 를 말로, 밑줄 이스케이프, 인라인 frac, 블록 합과 곱 범위, 다음과 같다, 각주 위치, 피동 |
| fisher-information | qquad 를 gathered 로, 밑줄 이스케이프, tfrac, 증명의 요지 셋, 다음이, 와의 제목, 닿는다, 각주 위치, 블록 소개 |
| information-criteria | 한 줄 블록 분리, BIC 값 -9.18 을 -9.19 로, tfrac, 에서의, 와의 제목 둘, 피동, 블록 소개, 아래첨자 |
| lincoln-petersen-estimator | 블록 소개, 아래 조건들, 아래첨자, 문장 재구성 |
| jolly-seber-model | aligned 와 qquad 를 gathered 로, 정의 순서, 아래 조건들, 와의 제목, 피동 |
| linear-regression | qquad 를 gathered 로, underbrace, 밑줄 이스케이프, 증명의 요지, 블록 소개, 각주 위치, 붙이다, 아래첨자 |
| bias-variance-decomposition | 블록 소개, 에서의 넷, 밑줄 이스케이프, 쪼개다 |
| cross-validation | 밑줄 이스케이프, 블록 뒤 를 와 이다, 블록 합 범위, 에서의 셋, 증명의 요지, 각주 위치 셋, 자리, 와의 |
| difference-in-differences | 다음과 같다, 문장 재구성 |
| generalized-linear-models | text, qquad 를 gathered 로, 블록 합 범위, 인라인 합, 다음과 같다, 다음이, 자리, 피동, 블록 소개 |
| instrumental-variables | 다음과 같다, 다음 셋, 밑줄 이스케이프, 에서의 제목, 다음이, 피동 |
| kernel-density-estimation | qquad 와 aligned 를 gathered 로, tfrac, 블록 합 범위, 인라인 합, 증명의 요지, 자리, 에서의, 상자 핵 효율 7% 를 8% 로, 피동 |
| lepski-method | 선택 규칙의 text 를 문장으로, 다음이, 다음 등식, 피동 |
| local-asymptotic-normality | 밑줄 이스케이프, 블록 곱 범위, 인라인 합, qquad 를 문장으로, LAN 정의 재구성, 피동 |
| local-average-treatment-effect | 다음 값, 다음 기댓값, 다음 등식, 피동 |
| logistic-regression | qquad 를 gathered 로, 블록 합 범위, softmax 분모 범위, 사례 대조 제목, 피동 |
| m-estimators | 인라인 합, arg min 표기, Huber 를 gathered 와 cases 로, 증명의 요지 셋, 인용 위치, 다음 수렴 |
| breakdown-point | 다음 값, 자리, 증명의 요지, LMS 중앙값 범위, 에서의, 긴 인라인 수식, 피동 |
| manski-bounds | 다음 값, 피동 |
| balke-pearl-bounds | aligned 셋을 gathered 로, text 를 문장으로, 블록 합 범위, 인라인 합, 다음과 같다, 증명의 요지, 와의 제목, 피동 |
| marginal-treatment-effect | aligned 를 gathered 로, 밑줄 이스케이프, 다음과 같다, 블록 뒤 조사 시작, 다음 등식, 와의 제목, 피동 |
| capital-asset-pricing-model | 다음과 같다, 블록 뒤 조사 시작 둘, 밑줄 이스케이프, 인용 위치, 로부터의 제목, 붙다, 와의 |
| minimum-covariance-determinant | 밑줄 이스케이프 전부, qquad 를 gathered 로, 블록 합 범위, 증명의 요지 셋, 인용 위치, 다음 값, 피동 |
| nadaraya-watson-estimator | aligned 와 text 를 gathered 로, 블록 합 범위, 다음과 같다, 와의 제목, 에서의 |
| chi-squared-distribution | 인라인 frac, 인라인 합, qquad, 증명의 요지 둘, 다음 등식, 에서의 |
| f-distribution | qquad 를 gathered 로, 인라인 dfrac, 증명의 요지 둘, mathrm 아래첨자, 와의 제목 |
| analysis-of-variance | 제곱합 셋을 gathered 로, 블록 합 범위, 증명의 요지 둘, 블록 뒤 조사 시작, 인용 위치, 로의 |
| james-stein-estimator | 자리, 양의 부분 식, 문장 재구성, 증명의 요지, 인용 위치, 다음 값 |
| empirical-bayes | 밑줄 이스케이프, 인라인 합, 다음과 같다 셋, 인용 위치, 피동 |
| ledoit-wolf-shrinkage | 표시식 둘을 gathered 로, 블록 합 범위, 증명의 요지, 인용 위치, 문장 순서 |
| linear-mixed-models | 표시식 셋을 gathered 로, 맨 대괄호, 다음과 같다, 다음 등식 |
| generalized-linear-mixed-models | qquad 를 gathered 로, 맨 대괄호, 인라인 text, 블록 곱 범위, 인라인 합, 다음과 같다, 분열문, 에서의 |
| perfect-codes | 자리 셋, 블록 합 범위 둘, 다음과 같이, 증명의 요지, 에서의 |
| plackett-luce-model | 인라인 frac 과 표의 frac, 인라인 합, 블록 합과 곱 범위, 밑줄 이스케이프, 증명의 요지, 다음과 같다 둘, 자리 둘, 뽑히다 |
| proper-scoring-rules | 인라인 text, 표의 인라인 합을 표시식으로, 긴 인라인 적분, 증명의 요지, 다음을 둘, 인용 위치 셋, 와의 제목 |
| isotonic-regression | text 와 qquad 표시식을 문장과 블록으로, 밑줄 이스케이프, 인라인 합, 긴 인라인 둘, 증명의 요지 둘, 인용 위치, 자리, 로의 |
| grenander-estimator | 블록 뒤 조사 시작, 밑줄 이스케이프, 인라인 합과 곱, 긴 인라인, 증명의 요지, 인용 위치 셋 |
| quantile-regression | 인라인 frac 과 합, 맨 대괄호, text 와 quad 표시식을 gathered 로, 블록 뒤 조사 시작 둘, 증명의 요지, 다음을, 인용 위치 |
| expected-shortfall | 밑줄 이스케이프를 mathrm 아래첨자로, 블록 뒤 조사 시작 둘, qquad 를 gathered 로, 증명의 요지, 다음과 같다, 기댓값 기호 |
| coherent-risk-measures | 블록 뒤 조사 시작 둘, qquad, 긴 인라인, 증명의 요지, 밑줄 이스케이프, 다음이, 기댓값 기호 |
| quasi-likelihood | qquad 를 gathered 로 둘, 블록 합 범위 셋, 인라인 합 다섯, 맨 대괄호, 다음과 같다, 다음이 |
| generalized-estimating-equations | qquad 를 gathered 로 셋, 블록 합 범위, 인라인 합 셋, 긴 인라인 둘, 맨 대괄호 |
| area-formula | 밑줄 이스케이프, 블록 뒤 조사 시작 셋, 자리 다섯, 증명의 요지, 다음이 넷, 블록 합 범위, 긴 인라인 |
| rank-correlation | 블록 합 범위, 인라인 합 둘, qquad 를 gathered 로 둘, 다음과 같이, 다음을, 각주 위치, 인라인 분수 |
| rasch-model | 다음이 다섯, 다음을, 블록 곱과 합 범위, 인라인 합 셋, 각주 위치 셋, 과의 |
| item-response-theory | 다음이 넷, 인라인 합 셋, 블록 곱 범위, 에서의, 각주 위치 둘 |
| regression-discontinuity | 에서의 셋, 블록 앞 소개, 다음은 |
| regularization | 밑줄 이스케이프, 블록 뒤 조사 시작 셋, text 와 quad, qquad, 블록 합 범위, 에서의 |
| riemann-stieltjes-integral | 밑줄 이스케이프, 블록 합 범위 셋, 인라인 합 둘, tfrac, 증명의 요지 둘, 다음이 넷, 에서의, 과의, 자리 둘, 기댓값 기호 |
| information-geometry | 밑줄 이스케이프, tfrac, 블록 뒤 조사 시작, 다음이, 각주 위치 둘, 으로의, 과의 |
| riesz-markov-kakutani | 밑줄 이스케이프, tfrac, 맨 대괄호, text 를 문장으로, 블록 뒤 조사 시작 둘, 증명의 요지 둘, 인라인 분수와 합, 으로의 |
| schnabel-estimator | 밑줄 이스케이프, 블록 뒤 조사 시작 셋, 블록 합 범위, 인라인 합 둘, 다음을, 과의 |
| reed-muller-codes | 밑줄 이스케이프, 긴 인라인 식 둘, 블록 합 범위, 증명의 요지, 자리, 붙인 |
| polar-codes | 밑줄 이스케이프, text 를 문장으로, qquad, 다음과 같은, 증명의 요지, 와의 |
| self-dual-codes | 자리, qquad, aligned, 에서의, 블록 합 범위, 밑줄 이스케이프, 증명의 요지 둘, 다음이, 다음을 |
| kalman-filter | 밑줄 이스케이프, qquad 셋, 블록 도입 문장, 기댓값 기호, 증명의 요지, 블록 뒤 조사 시작, 각주 위치 셋, 인라인 합, 다음과 같다, 자리, 과의 |
| ensemble-kalman-filter | 밑줄 이스케이프, 긴 인라인 식, tfrac, qquad, 블록 합 범위, 각주 위치 셋, 로의, 붙 |
| extended-kalman-filter | 밑줄 이스케이프, 인라인 dfrac, qquad 넷, 블록 도입 문장, 에서의, 각주 위치 둘 |
| moving-horizon-estimation | 밑줄 이스케이프, qquad, aligned 와 text, 블록 합 범위, 와의, 증명의 요지, 기댓값 기호 |
| particle-filter | 밑줄 이스케이프, 인라인 합 셋, 블록 합 범위 둘, 기댓값 기호 둘, 블록 뒤 조사 시작, 각주 위치 둘, 증명의 요지 |
| particle-mcmc | 밑줄 이스케이프, 블록 곱과 합 범위, 증명의 요지, 각주 위치 여섯, 자리 셋 |
| rauch-tung-striebel-smoother | 밑줄 이스케이프, qquad, aligned, tfrac, 블록 뒤 조사 시작, 증명의 요지, 다음과 같다, 기댓값 기호 셋 |
| recursive-least-squares | aligned, 인라인 합 셋, 블록 합 범위 둘, 다음이, 와의 제목 |
| shifts-of-finite-type | 밑줄 이스케이프, 자리, 블록 뒤 조사 시작, 블록 합 범위, 각주 위치, 증명의 요지, 아래첨자 글자 표기 |
| smc-samplers | 블록 곱과 합 범위, 각주 위치 셋, 다음을 |
| generalized-procrustes-analysis | 밑줄 이스케이프, 블록 합 범위, 블록 도입 |
| probabilistic-pca | qquad 셋, 블록 합 범위 둘, 기댓값 기호, text 위첨자, 와의 제목 |
| stein-unbiased-risk-estimate | 밑줄 이스케이프, 괄호 아래첨자, 인라인 합 둘, 블록 합 범위, 자리, 붙, 다음이 셋, 각주 위치 셋 |
| sufficient-statistics | 밑줄 이스케이프, qquad, 인라인 합 넷, 정리 다음이다 넷, 증명의 요지 셋, 다음과 같다, 각주 위치 넷 |
| t-distribution | 인라인 분수 셋, 다음과 같다, 다음이, 증명의 요지, 각주 위치 둘, 로의 제목 |
| felsenstein-pruning-algorithm | aligned와 quad, 블록 합 범위 둘, 자리 넷, 증명의 요지, 과의 제목, 다음이 |
| neighbor-joining | qquad 둘, 인라인 합, 붙 다섯, 와의 둘, 증명의 요지, 다음을 |
| bahadur-representation | 밑줄 이스케이프 넷, 인라인 정의, 증명의 요지, 블록 도입 |
| dirichlet-distribution | 인라인 곱과 합, 블록 곱 범위, 기댓값 gathered, 각주 위치 |
| dirichlet-process | 블록 합 범위 넷, 인라인 경험분포, gathered, 각주 위치 둘, 증명 문장 |
| indian-buffet-process | 밑줄 이스케이프 셋, 블록 곱 범위, 기댓값 표기, 블록 도입 |
| hierarchical-dirichlet-process | aligned, 밑줄 이스케이프 일곱, 블록 합 범위 둘, 블록 도입 |
| quantum-relative-entropy | tfrac, 밑줄 이스케이프 여덟, 긴 인라인, 인라인 합, 정의 순서, 각주 위치 |
| quantum-chernoff-bound | 인라인 분수, 밑줄 이스케이프 셋, 과의 제목, 에서의, 증명 문장, 블록 도입 |
| topological-pressure | 밑줄 이스케이프 스물, 인라인 합과 분수, 블록 합 범위 넷, 증명 문장 |
| unscented-kalman-filter | qquad 넷, tfrac, 밑줄 이스케이프 열, 블록 합 범위, 에서의, 다음을, 기댓값 표기, 각주 위치 |
| upgma | 자리, 와의 둘, 붙, 다음을 둘, 다음이, 증명의 요지 |
| reed-solomon-codes | 밑줄 이스케이프 아흔여섯, 자리, 인라인 합과 곱, 블록 합과 곱 범위, 증명 문장 둘, 각주 위치, 대괄호 아래첨자 |
| bch-codes | 밑줄 이스케이프 스물셋, 긴 인라인 식, 붙, 인라인 곱, 증명 문장, 와의 |
| calibrated-forecasting | 블록 합 범위 셋, 다음이, 증명 문장, 인라인 합 |
| centroidal-voronoi-tessellations | 자리, quad, 블록 합 범위, 두 줄 블록, 각주 위치 |
| delta-method | 인라인 분수 다섯, 자리 둘, 에서의, 증명의 요지, tfrac |
| empirical-process | 한 줄 블록, 밑줄 이스케이프 스물셋, 기댓값 표기, 인라인 평균, 증명 문장, 에서의 |
| bootstrap | 밑줄 이스케이프 여섯, 블록 범위 둘, 에서의 둘, 기댓값 표기, 증명 문장 |
| hypothesis-testing | 두 줄 블록 셋, 다음과 같다, 각주 위치, 와의, 인라인 분수, 증명 문장 |
| bayes-factors | 에서의, 다음과 같다 둘, 각주 위치 셋, 인라인 분수 |
| chernoff-stein-lemma | 밑줄 이스케이프 여든아홉, text, qquad, 다음과 같다 셋, 인라인 합과 분수, 증명의 요지 |
| confidence-intervals | 밑줄 이스케이프, dfrac, 블록 도입, 각주 위치, 와의, 붙는다 |
| family-wise-error-rate | 블록 도입, 합집합 범위, 다음과 같다 |
| false-discovery-rate | 기댓값 표기, 인라인 합, 각주 위치, 증명의 요지 |
| fisher-exact-test | 인라인 합, 증명 문장 둘, 과의, 블록 도입 |
| influence-function | 에서의, 하첨자 괄호, 합 범위, 자리 |
| jackknife | 합 범위 셋, 블록 도입, 증명의 요지, 에서의 셋 |
| kolmogorov-smirnov-test | tfrac, 밑줄 이스케이프, 합 범위, 각주 위치 |
| confidence-sequences | text, 자리, 기댓값 표기, 증명의 요지, 에서의, 각주 위치 |
| e-values | 인라인 분수, 닿다, text, qquad, 기댓값 표기, 과의, 각주 위치 |
| likelihood-ratio-test | 밑줄 이스케이프, qquad, tfrac, 증명의 요지, 블록 도입, 각주 위치 |
| log-rank-test | 블록 합 범위 둘, qquad, 블록 도입, 과의 |
| cox-proportional-hazards | 블록 합과 곱 범위, qquad, 다음과 같다, 블록 도입, 인라인 합 |
| accelerated-failure-time | 인라인 합, 블록 곱 범위, 블록 도입 넷, 과의 |
| fine-gray-model | 한 줄 블록 넷, text, 다음과 같다 셋, 블록 도입, 과의 |
| frailty-models | tfrac, 인라인 분수, qquad, text, 블록 도입 여섯, 각주 위치 여섯 |
| pearson-chi-squared-test | 인라인 분수와 합, 다음과 같다 둘, 증명의 요지, 블록 합 범위, 과의, 으로의, 각주 위치 |
| permutation-test | 붙다 여섯, 자리, 증명의 요지, 블록 도입, 과의 |
| conformal-prediction | 붙이다, 증명의 요지, 블록 도입 둘, 와의 |
| conformal-risk-control | 붙이다 다섯, 다음과 같다, 인라인 합과 분수, 기댓값 표기, 자리 둘, 과의 |
| mondrian-conformal-prediction | 다음과 같다, 블록 도입 |
| quadratic-edf-statistics | 밑줄 이스케이프, 디스플레이 합 범위, 인라인 합, 증명의 요지, 각주 위치 |
| schoenfeld-residuals | 다음과 같다, 디스플레이 합 범위, 인라인 합과 분수, 증명의 요지, 기댓값 표기 |
| sequential-probability-ratio-test | 한 줄 블록 일곱, qquad, text, 증명의 요지 넷, 다음을, 다음이다, 인라인 합, 곱 범위, 각주 위치 |
| cusum | tfrac 넷, qquad, 닿다 셋, 에서의, 다음을, 증명의 요지, 다음이, 합 범위 |
| bayesian-change-detection | qquad 셋, 증명의 요지, 다음이, 디스플레이 합과 곱 범위 |
| group-sequential-design | 한 줄 블록 둘, 다음을, 각주 위치 셋 |
| sign-test | 블록 도입, 디스플레이 합 범위 |
| hill-estimator | 다음과 같다, tfrac, 디스플레이 합 범위, 에서의 둘, 증명의 요지, 각주 위치 넷 |
| rescaled-range | 밑줄 이스케이프 넷, tfrac 여섯, 인라인 합, qquad, 디스플레이 합 범위, 기댓값 표기, 와의, 각주 위치 일곱 |
| detrended-fluctuation-analysis | 밑줄 이스케이프 넷, 디스플레이 합 범위, tfrac 둘, 에서의, 과의, 다음과 같이, 되었다 둘, 각주 위치 일곱 |
| kalman-bucy-filter | 디스플레이 도입, 두 방정식 gathered, 필터 식 gathered, 증명의 요지 |
| bretagnolle-huber-inequality | 밑줄 이스케이프, 디스플레이 도입 둘, 자리, 인라인 frac 둘, 와의 |
| minimax-lower-bounds | 밑줄 이스케이프, 디스플레이 도입, 증명의 요지, 인라인 합, 자리 |
| trimmed-mean | 디스플레이 합 범위, 디스플레이 도입 셋, 효율 문장 |
| wilcoxon-rank-sum-test | 자리, 증명의 요지 둘, 두 등식 gathered, 인라인 frac 둘, 디스플레이 합 범위, 각주 위치 둘 |
| wilcoxon-signed-rank-test | 붙다, 디스플레이 합 범위, 인라인 합, 두 등식 gathered, 증명의 요지 |
| hodges-lehmann-estimator | 첨자 중앙값, 디스플레이 도입 둘, 효율 문장 |
| theil-sen-estimator | 와의 |
| window-functions | quad 목록 둘, 인라인 frac 여섯, 디스플레이 합 범위 넷, 붙다, 자리, 로의 둘, 다음과 같다 둘, tfrac, 인라인 합 |
| dolph-chebyshev-window | 디스플레이 도입 다섯, 디스플레이 합 범위, 다음이, 닿다, 증명의 요지, 인라인 합 |
| slepian-sequences | 인라인 합, 디스플레이 합 범위, 인라인 분수, 이스케이프 밑줄, 디스플레이 도입 |
| kaiser-window | quad 목록, 이스케이프 밑줄, text, 증명의 요지, 에서의, 긴 인라인 식 |
| pitman-yor-process | 인라인 분수, dfrac, 인라인 곱, 디스플레이 합과 곱 범위, 와의 |
| z-transform | tfrac, 인라인 분수, 디스플레이 도입, 디스플레이 합 범위, 증명의 요지, 과의 |
| cepstrum | 자리, 인라인 분수, tfrac, 인라인 합, 이스케이프 밑줄, qquad |
| fir-filters | 붙다, 인라인 분수, tfrac, 디스플레이 합과 곱 범위, 인라인 합 |
| iir-filters | 디스플레이 도입, 디스플레이 합 범위, 붙다 |
| butterworth-filter | 인라인 분수, 디스플레이 곱 범위, qquad, 이스케이프 밑줄, dfrac, 와의 |
| goertzel-algorithm | 인라인 합, 이스케이프 밑줄 |
| matched-filter | 자리, 이스케이프 밑줄, 긴 인라인 식, qquad, 증명의 요지, 인라인 합, 인라인 분수 |
| multirate-signal-processing | 되었다, 인라인 분수, 경우 나눔, 디스플레이 합 범위, qquad, 인라인 합, tfrac |
| half-band-filter | 자리, 인라인 분수, 디스플레이 도입, 디스플레이 합 범위, 조건 문장화 |
| parks-mcclellan-algorithm | 와의, 닿다, 자리, 인라인 분수, 디스플레이 합 범위, 증명의 요지 |
| wavelet-transform | 자리, 인라인 분수, 인라인 bigcup, 이스케이프 밑줄, 디스플레이 합 범위 |
| lifting-scheme | 자리, 인라인 분수, 이스케이프 밑줄, 디스플레이 합과 곱 범위, 인라인 합, 증명의 요지 |
| biorthogonal-wavelets | 과의, 자리, 인라인과 표 분수, 디스플레이 합 범위, tfrac, 붙다 |
| wiener-filter | 인라인 분수, 디스플레이 도입, 디스플레이 합 범위, 붙다 |
| levinson-durbin-algorithm | 이스케이프 밑줄, 괄호 뒤 밑줄 표기, 인라인 분수, 디스플레이 합 범위, 인라인 합 |
| autoregressive-models | 이스케이프 밑줄, qquad, 디스플레이 합 범위, 인라인 합, 다음과 같다, 각주 위치 |
| arma-models | 이스케이프 밑줄, qquad, 디스플레이 합 범위, 인라인 합, 다음과 같이, 각주 위치 |
| arfima-models | 이스케이프 밑줄, qquad, 다음과 같다, 인라인 분수, 인라인 합, 자리, 각주 위치 |
| arima-models | 이스케이프 밑줄, 붙다, 과의, qquad, 긴 인라인 식, 각주 위치 |
| arma-state-space | 이스케이프 밑줄, qquad, 와의, 다음과 같다, 디스플레이 합 범위, 인라인 합, 각주 위치 |
| dickey-fuller-test | aligned, qquad, 디스플레이 합 범위, 다음이, 인라인 합 |
| garch-models | 이스케이프 밑줄, aligned, 다음과 같다, 증명의 요지, 자리, 과의, 디스플레이 합 범위, 기댓값 표기, 각주 위치 |
| egarch-models | 이스케이프 밑줄, 과의, 긴 인라인 식, 기댓값 표기, 각주 위치 |
| geweke-porter-hudak-estimator | 이스케이프 밑줄, qquad, 다음과 같다, 붙다, 과의, 디스플레이 합 범위, 인라인 합, 인라인 분수, 각주 위치 |
| kpss-test | qquad, 다음과 같다, 다음이, 디스플레이 합 범위, 인라인 합, 자리 |
| lattice-filter | 이스케이프 밑줄, 괄호 뒤 밑줄 표기, tfrac, 인라인 분수, qquad, 와의, 디스플레이 합 범위, 인라인 합 |
| lms-algorithm | 자리, 인라인 분수, 긴 인라인 식, qquad, 디스플레이 도입, 다음과 같다 |
| spectral-estimation | 디스플레이 합 범위, qquad, 인라인 분수, 인라인 합, 디스플레이 도입 |
| short-time-fourier-transform | 이스케이프 밑줄, 디스플레이 합 범위, qquad, tfrac, 인라인 분수, 인라인 합, 증명의 요지, 다음이, 다음과 같다 |
| modified-discrete-cosine-transform | 자리, qquad, tfrac, 인라인 분수, 증명의 요지, 다음과 같다, 이스케이프 밑줄 |
| stochastic-volatility | aligned, 다음이, 과의, 각주 위치, 기댓값 기호 |
| vector-autoregression | 이스케이프 밑줄, 각주 위치, 인라인 합, 디스플레이 도입 |
| cointegration | 이스케이프 밑줄, qquad, 다음과 같다, 다음이, 되었다, 과의, 각주 위치, 인용 부호 뒤 식, 디스플레이 합 범위 |
| johansen-test | qquad, 와의, 다음과 같다, aligned, 인라인 합, 디스플레이 합 범위 |
| whittle-estimator | 이스케이프 밑줄, 다음을, 과의, 각주 위치, 인라인 분수, 인라인 합, 디스플레이 합 범위 |
| local-whittle-estimator | 이스케이프 밑줄, 다음과 같다, 다음이, 붙이면, 인라인 분수, 각주 위치, 디스플레이 합 범위 |
| zero-inflated-models | tfrac, qquad, quad, 다음과 같이, 다음과 같다, 인라인 합 |
| vitali-set | 한 줄 디스플레이, tfrac, 각주 위치, 인라인 서로소 합집합, 디스플레이 합 범위, 디스플레이 도입 |

## 남긴 문제

없음.
