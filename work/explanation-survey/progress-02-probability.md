# 진행 02-probability

상태: 끝 (279/279). 12-14 32회차에 마지막 8개를 고쳤다.

순서는 `node dev/graph.mjs topo` 에서 묶음 문서만 뽑은 순서다.

## 끝낸 문서

| id | 고친 요지 |
| - | - |
| probability-overview | 수정 없음 |
| probability | 사건 확률을 결과 확률의 합으로, 균등일 때만 세기 공식, 상호독립을 식으로, 전확률의 분할 조건 |
| bayes | 연속판의 p 기호 정의 |
| birthday-problem | 수정 없음 (수치 검산) |
| dutch-book-theorem | s_j 를 상대가 고른다는 것 |
| diachronic-dutch-book | 조건부확률 식을 적음 |
| monty-hall-problem | 수정 없음 |
| nontransitive-dice | 수정 없음 |
| ballot-theorem | 수정 없음 |
| random-variables | 기댓값 두 합을 식으로, σ(X) 정의, Cov=0 조건 명시, Markov 링크를 markov-inequality 로 |
| binomial-distribution | 수정 없음 |
| borel-cantelli | 직관의 A_n 을 동전 사건으로 정확히, Chebyshev 링크를 chebyshev-inequality 로 |
| conditional-expectation | 틀린 용어 "부분적분 등식"(부분적분 문서 링크)을 부분 평균 등식으로, L² 구성이 피하는 것을 Radon–Nikodym 으로 |
| borel-kolmogorov-paradox | 수정 없음 |
| convergence-of-random-variables | 표의 Markov 링크, 거의 확실 수렴에서 확률수렴으로 가는 단계(측도의 연속성) |
| geometric-distribution | 수정 없음 |
| coupon-collector | 선형성 링크를 random-variables 로 |
| hypergeometric-distribution | 이항 근사 증명의 끝 문장 |
| kolmogorov-extension | "통조림 집합"을 저장소 용어 원기둥 집합으로, 직관의 전측도는 보여야 하는 것으로 |
| de-finetti-theorem | 유한열 근사를 앞 k 좌표, 4k/n 으로 정확히 |
| kolmogorov-zero-one-law | 수정 없음 |
| kolmogorov-three-series | Chebyshev 링크를 전용 문서로 |
| law-of-large-numbers | Chebyshev 링크를 전용 문서로, 두 번째 등장 링크 제거, 쌍별 무상관 조건을 공분산으로 정확히 |
| markov-inequality | 수정 없음 |
| chebyshev-inequality | 수정 없음 |
| concentration-inequalities | Bernstein 을 쓰는 경우를 "값의 범위에 비해 분산이 작은 변수"로 정확히 |
| bernstein-inequality | 수정 없음 (수치 예 검산) |
| cantelli-inequality | 수정 없음 (등호 예 검산) |
| empirical-bernstein-inequality | 자기 유계 함수 설명을 조건대로, 후회에 원어 |
| khintchine-inequality | ‖g‖_p 를 절대 모멘트의 p 제곱근으로, Δ_j f 의 뜻 |
| martingales | supermartingale 이름의 유래를 우조화함수로 바로잡음, 두 배 전략에서 틀린 E[T]=∞ 를 유계 조건이 깨지는 이유로, 근거 없는 Itô isometry 대응 주장 제거 |
| doob-decomposition | 근거 없는 A_∞ 적분가능성 수렴 조건 문장 제거 |
| burkholder-davis-gundy-inequality | 두 배 전략의 최대 손익을 경우별로 정확히 |
| burkholder-function | V_β 의 정의를 적음 |
| azuma-hoeffding-inequality | 수정 없음 (수치 예 검산) |
| differential-subordination | 수정 없음 |
| efron-stein-inequality | 수정 없음 (수치 예 검산) |
| moment-generating-function | 수정 없음 |
| chernoff-bound | 독립 합 절에서 상한이 어느 사건의 확률인지 밝힘 |
| multinomial-distribution | 기호 B(n,p_j) 가 이항분포임을 밝힘 |
| penney-game | 두 패턴이 같은 확률로 나오는 자리를 "연달아 던진 두 번"으로 바로잡음 |
| probability-density | 밀도 존재 조건을 동치로, 측도 0 집합에서 값을 바꿔도 같은 분포라는 논리, 예의 개수 |
| cauchy-distribution | 가정을 뺄 수 없음을 이 성질이 확인한다고 연결 |
| importance-sampling | φ 정의 추가, Bayes 사후분포에 자기정규화 추정량을 쓰는 이유 |
| logistic-distribution | Gumbel 요동의 차가 로지스틱이라 승률이 로지스틱 곡선이 되는 논리 연결 |
| quantiles | X² 분위수 예를 Q(1/2)^2=9 로 표기 |
| rosenthal-inequality | 수정 없음 |
| st-petersburg-paradox | 수정 없음 |
| stochastic-approximation | 수렴 정리 조건(f 연속, Y 의 이차 모멘트), 증명 요지의 마지막 항 처리, 점근 정규성의 a 문턱, Kiefer–Wolfowitz 의 Σα c 조건, 축약사상 판본을 유클리드 노름으로 한정, Q 학습은 최대노름 |
| robbins-siegmund-theorem | 각주 앞 빈 줄(목록에 붙어 각주로 안 읽히던 것) |
| talagrand-convex-distance | 고윳값 함수가 √2 로 나눠야 1-Lipschitz 라는 점 바로잡음 |
| graphical-models | 믿음 전파의 퍼텐셜과 N(u) 정의, Bethe 자유에너지 문장의 틀린 한정 제거 |
| two-envelope-problem | 수정 없음(수치 검산) |
| uniform-distribution | 수정 없음 |
| bertrand-paradox | 수정 없음(수치 검산) |
| radically-elementary-probability | 사건 확률 Pr 정의, 약한 큰 수의 법칙 증명을 무한소 ε 로, 4차 적률 3h² 로 바로잡음, SDE 계수 b(x), σ(x) |
| buffons-needle | π 추정 표본 수 문장을 표준편차 0.01 기준으로 바로잡음 |
| copulas | 수정 없음(수치 검산) |
| doob-meyer-decomposition | 한 줄 블록을 여러 줄로 나누고, 칸마다 보정항 λh, N_t − λt 의 마틴게일 검산, 류 (D) 의 까닭, B_t² 조건부 기댓값을 적었다 |
| covariance | 정의의 전개, 합의 분산의 이중합, X 와 X² 예의 적률, 최적 선형 예측의 유도와 최소 오차, 표본 공분산의 불편성을 적었다 |
| benford-law | 유효숫자와 로그 소수 부분의 관계, 첫 자리 확률의 차, 독립 곱의 Fourier 계수 분해, 로그정규 계수의 출처, Fibonacci 점근과 자연수 비율의 극한을 적었다(수치는 모두 검산해 맞았다) |
| jensen-inequality | 받침선이 있는 까닭, 기댓값 부등식의 전개, 조건부 꼴의 가산 받침선 증명, 거듭제곱 평균을 0과 r과 s 순서로 제한한 식, KL 이 음이 아닌 까닭을 적었다 |
| large-deviations | 이항 단조성과 log(n+1)/n 논법, 동전의 Λ* 유도, Λ* 의 볼록성과 유일한 영점, Markov 상계, 기울인 밀도, Sanov 의 KL 수치를 적었다 |
| gartner-ellis | 반례의 Λ* 계산, Markov 연쇄의 행렬 곱과 Perron 고윳값, 이차식 검산을 적었다. 상관 동전의 Λ*(0.8) 이 약 0.022 로 독립 동전 0.193 보다 아홉 배쯤 느리다는 수치를 계산해 넣었다 |
| markov-chains | μP 곱의 뜻, 정상분포를 푼 과정, 주기 증명, Chapman-Kolmogorov, 귀환 시간 검산, 고윳값과 수렴 속도 수치, 상세 균형, PageRank 고윳값 상한을 적었다 |
| branching-processes | 이차식 인수분해, 생성함수 합성과 평균, 가장 작은 근 증명, 볼록성과 접선, 임계에서 생존 확률이 약 2/n 으로 주는 수치, W_n 이 마팅게일인 까닭을 적었다 |
| hidden-markov-model | 한 줄 수식을 나누고, αβ 곱 유도, 평활과 필터링 수치 비교, Viterbi 예의 역추적, ξ 수치, Baum-Welch 의 방출 확률 갱신을 적었다 |
| kesten-stigum-theorem | 한 줄 블록을 풀고, 예 분포의 원시함수, 척추 밀도 유도, 꼬리합 상계, Borel-Cantelli 상수를 적었다. 개수 기호를 절댓값으로 바꿨다 |
| branching-random-walk | 한 줄 블록을 풀고, 가우스 꼬리, ψ 유도, θ* 최소화와 속도, Markov 상계, 두째 조건의 대수, 척추 한 걸음 평균을 적었다 |
| markov-chain-monte-carlo | 불변성 적분, Gibbs 채택 확률 1, MH 의 min 경우 나누기, 점근 분산 유도, AR(1) 유효 표본 수와 이변량 Gibbs 예를 적었다 |
| markov-decision-process | 한 줄 블록을 풀고, 등비급수 10, 가치 반복의 3.52 와 닫힌 꼴, 축약 부등식 단계, 정책 개선의 단조 논법, 예의 정책 반복과 LP 를 적었다 |
| normal-distribution | 극좌표 적분 단계, 공분산이 대칭 반양정치인 까닭, 특이 공분산 예, 적률 점화식과 EZ⁴=3, 완전제곱으로 MGF, ρ=0.8 조건부 예, 꼬리 상하한 유도와 t=2 비교, 최대 엔트로피를 적었다 |
| hanson-wright-inequality | 두 영역이 갈리는 까닭, 회전 후 고윳값 합과 분산, Frobenius 노름 예, 비대각 부분의 평균 0, Gauss 경우의 MGF 계산, 노름 정리의 두 꼬리 합치기를 적었다 |
| lognormal-distribution | 로그 수익의 평균과 분산, 평균과 분산 유도, 중앙값과 최빈값 예 1000, 607, 223, 곱과 거듭제곱, 적률 적분 블록, MGF 발산 까닭을 적었다 |
| optimal-stopping | 비서 문제 성공 확률 유도와 n=10 예, 한 줄 블록을 풀고 최소 우월마팅게일 귀납, 단조 경우의 한 단계 조건, Markov 고정점 식을 적었다 |
| gittins-index | 상수 팔의 지표 계산, 지표 정책 비교 5.5 와 5.45, λ 동치 증명의 차이 블록, 계산의 첫 상태를 적었다 |
| gaussian-isoperimetric-inequality | 원판 확률과 반공간 비교, 반공간의 경계 측도, r→0 유도, Poincaré 극한 까닭, 집중 부등식과 Lipschitz 논법, Borell–TIS 상수를 적었다 |
| ode-method | 한 줄 블록을 풀고, 적분 근사와 분산 크기, 부호 분석, Lyapunov 도함수, 선형화 미분, 발산 예를 적었다 |
| hermite-polynomials | 사영으로 Z³−3Z 유도, 분산, Rodrigues 확인과 직교성 부분적분 증명, x⁴ 분해와 Var Z⁴=96, 생성함수로 점화식 유도, 미분방정식 확인, Poincaré 까닭을 적었다 |
| paley-zygmund-inequality | 삼각형 예의 EX² 계산, Cauchy–Schwarz 단계, Cantelli 유도, Hölder 판, Khintchine 4차 적률, 분기 과정 생존 확률 1/2 예를 적었다 |
| partially-observable-mdp | 두 기댓값 −7.5 와 4.7 계산, 믿음 갱신의 수치 예, ρ 의 문턱 0.909, Bellman 각 항의 뜻, V₁ 예와 PWLC 약분 단계, 볼록성 예, Γ 크기 3, 27, 2187 을 적었다 |
| percolation | 경로 수 상계, 나무의 q = √5 − 2 유도, 결합 설명, Peierls 쌍대 회로 계산을 적었다. 하계의 경로 수를 2d(2d−1)^(n−1) 로, 유일성 논증에 무한 개 경우(삼분기점 논증)를 보탰다 |
| directed-percolation | 합집합 상계, p = 1/2 의 정확한 도달 확률 0.75 와 0.609, Markov 부등식 단계, 선형 확산의 Kingman 정리 근거, contact process 극한을 적었다 |
| first-passage-percolation | 삼각부등식의 이유, 동전 모형의 상하계, Kingman 조건, μ 의 동차성과 준가법성을 적었다. F(0) = p_c 에서 무한 군집이 생긴다는 잘못을 바로잡았다 |
| multitype-branching-processes | 특성방정식과 성체 비율 0.618, n = 4 근사 비교, 소멸 확률 고정점 유도, 사망이 있는 예, 마팅게일 단계를 적었다 |
| prophet-inequality | 문턱 규칙의 전체 증명, 중앙값 문턱, i.i.d. 에서 문턱 하나로 1 − 1/e 를 얻는 유도를 적었다 |
| prophet-secretary | 증명의 분해, 볼록성 현, q_i ≤ 1 단계, 적분 블록, 확실한 제안을 먼저 받는 예를 적었다 |
| random-binary-search-trees | 깊이 기댓값의 합과 n = 5 예, 높이 상수 c ≈ 4.311 의 유도, 포화 수준 γ ≈ 0.232 의 정상 방정식을 적었다 |
| random-walks | Stirling 수치 확인, 2차원 회전 기법, 최대원리와 도박꾼 파산 예, 전기회로 유도, 2차원과 3차원 판정, 완전그래프 왕복 시간 2(n−1) 을 적었다. 비교 정리의 포함 방향을 바로잡았다 |
| reversible-markov-chains | 상세균형에서 정상성 유도, 시간 역전 확률 계산, Kolmogorov 기준의 양방향 증명과 세 상태 예, 자기수반 계산, 세 방 연쇄의 고윳값 계산을 적었다 |
| ehrenfest-model | 상세균형 계산과 N = 4 확인, Kac 보조정리의 뜻, 평균 감쇠 유도, 고유함수 확인, 주기 2 와 게으른 판의 고윳값을 적었다 |
| kipnis-varadhan-theorem | 두 상태 예의 공분산과 분산 합, 포아송 방정식 해, 마팅게일 분해와 증분 분산, 레졸벤트 증명의 스펙트럼 적분과 지배수렴, MCMC 유효 표본 수를 적었다 |
| hausdorff-moment-problem | 이항 전개의 뜻, 균등분포의 Beta 적분 예, Bernstein 다항식 증명의 확장 논증, 로그정규 반례의 적률 불변 적분을 적었다 |
| hamburger-moment-problem | 이차형식과 Hankel 행렬, 반례 수열의 행렬식, 로그정규 적률 계산, 음이 아닌 다항식의 제곱합 분해, Carleman 조건이 충분조건뿐임을 적었다 |
| sir-model | 배가 시간, di/ds 적분, 보존량 미분, 문턱 증명, 최대 감염 비율과 최종 크기 유도, 집단면역 초과, 기하 분포 자손의 소멸 확률을 적었다 |
| endemic-sir-model | 매개변수의 출처, 평형점 유도, Lyapunov 함수 미분, 야코비 행렬과 감쇠, 주기 근사, 백신 문턱 약 93% 를 적었다 |
| network-epidemics | 간선 끝 세기, 전파 확률과 회복 기간 조건, 초과 차수 평균, 분산 항등식, 생성함수와 u 방정식, 지수 기호를 α 로 바꾼 이유, 지인 백신의 평균 차수를 적었다 |
| seir-model | 최종 크기가 σ 와 무관한 증명, 선형화 행렬과 특성방정식, 성장률 계산, 갱신방정식과 세대 간격의 라플라스 변환을 적었다 |
| matrix-bernstein-inequality | 제곱 전개, 스칼라 판 비교, Markov 와 대각합, Lieb 한 단계, 스칼라 부등식의 행렬 승격, θ 선택을 적었다 |
| matrix-chernoff-inequality | 외적 합의 성분 계산, 대각합과 Cauchy–Binet 행렬식, 최소 고윳값 예, 단순형 부등식, 0.00093 계산, 증명 블록 정리, 쿠폰 수집 극한을 적었다 |
| determinantal-point-process | 두 자리 예의 빈 확률, L 앙상블 정규화와 부피 해석, K 대각 성분 확인, 존재 조건이 지키는 확률, 확률생성함수 증명, Schur 갱신식과 예를 적었다 |
| noncommutative-khintchine-inequality | 직관 예의 Y 제곱 전개, p = 2 등호의 기댓값 전개, 계수 1 예의 두 제곱합 계산, 연산자 노름으로 옮기는 단계, 로그 인수를 줄일 수 없는 예의 설정, Rudelson 보조정리의 제곱 계산을 적었다 |
| strongly-rayleigh-measures | 음의 상관을 미분 비로 옮기는 단계, 무게 준 예의 차 확인, 증가 함수의 뜻, 닫힘 성질 셋의 이유, 크기 분포 인수분해의 확률 유도, 결정점과정의 생성다항식을 적었다 |
| exponential-distribution | 유리수 시각과 무리수로 넓히는 단계, 꼬리 적분 공식의 이유, 둘째 모멘트, 무기억성 계산, 최솟값의 일반화와 예, 합성곱 계산, Laplace 변환의 이유를 적었다 |
| continuous-time-markov-chains | 이산 근사의 점화식과 고정점, Q 행 합이 0 인 이유, 체류 시간의 경쟁 시계 설명, Kolmogorov 방정식의 극한, 두 상태 닫힌 꼴의 급수 계산, 균일화의 유도, 폭발의 확률 1 근거를 적었다 |
| contact-process | 두 사람 예의 비율 근거와 연립방정식 풀이, 유한 그래프에서 반드시 사라지는 이유, 그림 표현의 경로 정의, 쌍대성의 이유, 하한의 미분 부등식, 임계점 연속성의 이유를 적었다 |
| gamma-distribution | 꼬리 확률 미분의 상쇄, 적률 적분과 분산, 예의 표준편차, 합의 합성곱 치환, 비의 Jacobi 계산과 분해, 켤레 사전분포 계산을 적었다 |
| beta-distribution | Bayes 비례식, 최댓값 위치와 0.44 배 계산, 적률과 분산 유도, 사후 평균이 당겨지는 이유, 순서통계량 밀도의 셈과 예, 계승 규칙의 출처를 적었다 |
| gillespie-algorithm | 긴 조각의 문제, 지수 대기시간의 극한, 성향이 조합의 수인 이유, 마스터 방정식 항의 뜻, 정상분포가 Poisson 인 유도, Kurtz 정리의 규모 계산, 타우 도약 예를 적었다 |
| jukes-cantor-model | 두 상태 닫힌 꼴 대입, 치환 빈도 3α 의 이유와 p 와 d 의 변형, 행렬 지수 급수 계산, 정상분포와 가역성 근거, 경로 길이 2T 의 이유, 델타 방법의 도함수를 적었다 |
| general-time-reversible-model | 직관 식 p 의 근거와 d 풀이, F81 전이확률과 대각 성분, 정규화의 뜻과 모수 셈, 대칭화 성분 계산, 고윳값이 0 이하인 이유, 도르래 원리의 계산, GTR 거리 식의 출처를 적었다 |
| kimura-two-parameter-model | 전이가 1/3 이어야 하는 이유, 두 비율로 모수를 가르는 순서, 진화 거리 정의의 근거, 고유벡터 확인과 전이확률 유도, 경로 2T 의 계산, P 와 R 의 식 변형, κ 추정 단계를 적었다 |
| order-statistics | 최솟값 평균 200 의 근거, 밀도의 경우의 수 계산, 역변환의 분포함수와 베타분포 대입, 결합밀도의 n! 이유, 지수 간격 평균의 합, 표본 분위수 극한의 표준화 계산, 중앙값 분산 계산을 적었다 |
| extreme-value-distributions | 세 꼬리에서 1 − c/n 꼴로 맞추는 계산, 일반화 극값 분포의 세 경우 확인, 최대 안정의 묶음 논증과 형태 수렴, Poisson 근사의 로그 계산, 끌림 영역 조건의 뜻과 충분조건, 정규분포 정규화 상수를 적었다 |
| generalized-pareto-distribution | Pareto 초과량 계산, 세 꼬리를 한 꼴로 맞추는 모수, 정의역 끝점의 이유, 평균의 적분 유도, 극값 분포와의 관계식 변형과 뜻, 정리의 Poisson 근사 연결, 분위수 추정식 유도를 적었다 |
| pareto-distribution | 지수분포와 비교한 비율 계산, 밀도 유도, 문턱 조건부 꼬리, 적률 적분, 상위 몫 유도와 지수 풀이, 최댓값 극한 계산, 최대가능도 유도와 Hill 추정량 연결을 적었다 |
| phase-type-distributions | 두 단계 생존함수의 근거와 밀도 미분, 평균과 분산, s 의 뜻과 흡수 조건, 전진 방정식으로 본 정리 증명과 적률 유도, 행렬 지수와 적률 계산, 합의 블록 행렬, Erlang 근사와 변동계수를 적었다. 그대로 쓰이던 이스케이프 밑줄을 고쳤다 |
| poisson-distribution | 영 확률의 지수 변환, 이웃 확률 비의 유도, 적률 계산의 첨자 이동, 독립합의 단계 설명, 극한정리 셋째 인수의 수렴, Le Cam 부등식의 읽는 법을 적었다 |
| poisson-process | 개요 예의 수치, 이항 그림에서 독립과 지수 대기시간, 정의 예의 대입, 첫 간격과 감마분포 근거, n = 1 조건부 균등 계산, 중첩과 세분의 확률 분해, Markov 세기의 근거를 적었다. 그대로 쓰이던 이스케이프 밑줄을 고쳤다 |
| birth-death-process | 직관 균형식의 뜻과 풀이, 도착이 보는 비율의 이유, 상세균형 귀납 증명, 곱꼴 정상분포 세 예와 Erlang B 계산, 재귀성의 도달 확률 유도, 폭발의 두 방향, 선형 과정의 평균과 소멸 확률을 적었다 |
| compound-poisson-process | 금액의 평균과 분산, 전체 분산 분해, 특성함수 급수 계산과 적률, 크기별 분해의 세분 근거와 계산, Panjer 점화식의 생성함수 유도와 예, 무한 분해 가능성의 쉬운 방향을 적었다 |
| polya-urn | 직관 분자 계산, 교환 가능성 증명과 예, 베타 혼합 증명의 적분과 감마 곱, 마팅게일 항별 설명, 베이즈 사후 평균, 일반화 함수 유도와 불안정성을 적었다 |
| renewal-process | 재생 방정식의 조건부 유도, Poisson 검산 적분, 강한 법칙 끼우기 식, Wald 정지시간 이유와 반대 부등식, 보상 정리 분해, 검사 역설 계산, 잔여 수명 극한 유도를 적었다 |
| queues | 정규화 등비급수, 도착 증가의 효과, 정상분포 증명과 평균, Little 법칙 면적 논증, 머무는 시간 적률생성함수 계산, PK 공식 유도와 수치, Jackson 흐름 방정식을 적었다 |
| erlang-c-formula | 균형식 정렬과 등비급수, 공식 분자와 분모의 뜻, Erlang B 계산 비교, 정상분포 유도, 평균 대기의 이유, 점화식 수치 검산, 줄 나눔 비교, Halfin-Whitt 예를 적었다 |
| lindley-equation | 최댓값 표현의 전개 한 단계와 검산, 지수 꼬리의 정지 정리 끊기, M/M/1 근 계산, Kingman 상한 수치 예를 적었다 |
| mg1-queue | 평균값 공식의 제곱 전개와 풀이, 카페 수치, 생성함수 식 유도와 M/M/1 약분, 바쁜 기간 식과 이용률 검산을 적었다 |
| cardy-formula | 등각 불변 추측의 뜻, 교차비 예, 초기하함수 꼴의 유래, 정사각형 대칭, Mobius 정규화 근거, Smirnov 함수의 뜻, 짧은 호 적분, 깨지는 밑줄 표기를 고쳤다 |
| simple-exclusion-process | 고리의 들어오고 나가는 비율 계산, 흐름 확률, 곱측도 흐름과 고리 차이, 열방정식 상쇄 계산, 척도 이유, 희박파 특성선 유도, 계단 흐름 1/4, 밑줄 표기를 적었다 |
| ising-model | Peierls 셈과 합의 수치, 가중치 뜻, 한 점 경계 계산, Potts 변환 상수, 1차원 독립성과 기댓값, 임계값 수치, 밑줄 표기를 고쳤다 |
| glauber-dynamics | 조건부 확률 계산과 머무는 걸음, 가역성 식, 결합 거리 감소 계산과 혼합시간 풀이, 격자 조건 수치, 단단한 알갱이 영향 이유, 밑줄 표기를 고쳤다 |
| griffiths-inequality | 수치 예, 곱의 상쇄와 미분이 공분산이라는 식, 두 부등식 증명의 전개와 짝짓기 단계, 단조성 미분을 보탰다 |
| swendsen-wang-algorithm | Glauber 의 머무는 시간 수치, 결합 확률, Edwards–Sokal 무게의 인수 뜻, 두 조건부 분포, 불변성 검증 식을 보탰다 |
| tree-reconstruction | 부모 자녀 곱의 기댓값 계산, 순서쌍 수 세기, 신호 대 흔들림 비와 등비급수, 채널 고윳값, 문턱 수치, tanh 관계 유도, SBM 문턱 대입을 보탰다 |
| stochastic-block-model | 기댓값 행렬의 고윳값, 평균 차수 예, 문턱 수치 예와 나무 대응, 비역행 행렬 문턱의 제곱 비교, 완전 복원 기댓값 계산을 보탰다 |
| two-timescale-stochastic-approximation | 치우침의 분산 식, 반복과 정의를 줄 나눈 블록, 보폭 조건의 뜻과 수렴 확인, 잡음 분해, 느린 방정식의 부호 분석을 보탰다 |
| uniform-spanning-tree | Wilson 증명의 방향 목록과 순환 걷어 내기 식, 수축 대응, 유효저항 회로 계산, 음의 상관 나무 목록을 보탰다 |
| hamiltonian-monte-carlo | 걸음 수 비교 수치, 확장 분포의 인수 분해, H 보존 미분, 원 운동 블록, leapfrog 계산과 가역성 검산, 밑줄 표기를 고쳤다 |
| hard-core-model | 무게 합 계산, 국소 확률 유도, 준동형 대응 이유, 나무 재귀 유도, 유일성 문턱 풀이, 혼합 조건 예, K_dd 분배함수 뜻, 밑줄 표기를 고쳤다 |
| barvinok-interpolation | 로그 전개 계수 모으기, 영점 계산, 절단 오차 유도 블록과 눈금 바꾸기, 원판 밖 예, 계수 수 근거, 밑줄 표기를 고쳤다 |
| wald-identity | 상쇄 수치, 증명의 기댓값 전개 블록, 정지시간이 아닐 때 틀리는 이유, 둘째 항등식 증명, 도박꾼 파산 풀이, 지수 항등식 예를 보탰다 |
| hard-hexagon-model | 전이행렬 성분 뜻과 n=3 합, 고윳값 방정식, z=1 황금비 예, q 급수 계수 예, 점유 확률 값, 부분격자 구분, 지수 1/9 근거를 보탰다 |
| weak-convergence | 값 수렴이 깨지는 분산 계산, 격자값 집합으로 고친 반례, 시험함수 예, 정의 블록, 특성함수와 적률 반례 설명, 연속사상 정리 증명을 보탰고 표 머리 낱말을 바꿨다 |
| central-limit-theorem | 제곱근 배율 이유, 정규밀도와 정리 블록 나누기, 주사위 수치와 정확값, 증명의 지수 극한 단계, Lindeberg 조건 뜻, de Moivre 보정 수치, Bernoulli 오차 비를 보탰다 |
| characteristic-functions | 무게중심 예, 주사위 합의 계수 세기 블록, 정규 합의 지수 덧셈, 미분 공식 근거와 예, 연속성 반례 설명, 양정치 전개 블록, 이항에서 Poisson 극한을 보탰다 |
| gaussian-processes | 정의를 밑줄 없이 다시 쓰고 평균과 공분산 블록을 나눴고, 조건부 평균 분산 블록과 뜻, 미분 공분산 근거, 연속성 판정의 Brown 운동 계산을 보탰다 |
| brownian-motion | 시간 공간 눈금 예, 변동 규모 계산, 열방정식 양변 미분, martingale 뜻과 둘째 과정 증명, 정지시간 뜻, 최댓값 수치 풀이를 보탰다 |
| arcsine-law | 분포 블록 나누기, 반사 원리 합의 소거와 경로 세기, Stirling 근사 블록과 Riemann 합, 편각 확률 계산, Chebyshev 영점 각을 보탰다 |
| branching-brownian-motion | 맨 앞 속도의 꼬리 계산과 수치 예, 갈라짐 항의 증가분 계산, 곱 기댓값 식의 뜻, 진행파 속도 유도 블록, Bramson 위치 블록, 미분 martingale 뜻을 보탰다 |
| brownian-bridge | 분산 전개, 공분산 전개 블록, 구간 판본 설명, 시간 변환 표현의 공분산 계산, 최댓값 블록 나누기와 수치 예, 반사원리 밀도 비, Karhunen–Loève 직교성 블록을 보탰다 |
| donsker-invariance-principle | 꺾은선 만드는 법과 거리 블록, 예의 부분합 계산, 긴밀성 두 조건의 뜻, 적분 범함수의 배율과 분산 1/3 계산을 보탰다 |
| feller-processes | 깨지는 아래첨자를 모두 없앴다. 작은 t 근사, 반군 정의, 생성원 정의와 Brown 운동 테일러 전개, 양의 최대 원리와 레졸벤트 부등식 유도, Dynkin 예를 보탰다 |
| ito-integral | B_T 제곱 전개와 두 합을 블록으로 나눴다. 등거리 확인, 로그 주가의 Itô 보정 유도와 예, 지수 마팅게일과 Novikov 조건 블록을 보탰다 |
| girsanov | 밀도 비 블록을 나누고 부호 설명, dL 블록과 2차 변동 보정 설명, 표류 변화와 기댓값 식 풀이, 위험 시장가격 설명을 보탰다 |
| bmo-martingales | 깨지는 아래첨자를 모두 없앴다. 정지 시각 기댓값 설명, 조건부 기댓값 블록, 노름 설명, 에너지 부등식 증명과 John–Nirenberg 급수 블록을 보탰다 |
| law-of-iterated-logarithm | 깨지는 아래첨자를 모두 없앴다. 합 블록, limsup과 liminf 블록 나누기, 위아래 한계의 지수 계산, 원점 근처 법칙, Strassen 블록 설명을 보탰다 |
| levy-modulus | 연속률 정의를 말로 먼저 풀고, Lévy 정리 블록의 두 상한 설명, 독립 증분 확률의 지수 부등식 블록, n=1000 수치 예, 반복로그 법칙과의 대비를 보탰다 |
| levy-processes | 깨지는 아래첨자를 모두 없앴다. 도약 부분 특성함수 유도 블록, Poisson 예, 정의 조건의 뜻, Lévy 측도 조건과 보정 항 설명, 생성원과 특성함수의 관계, 무한 분해 블록을 보탰다 |
| completely-random-measures | 무게 밀도와 무한 개수 설명, 무게 합 평균 블록, 유한 조건 블록과 뜻, 안정 과정 설명, Laplace 범함수 풀이와 감마 과정의 Frullani 적분 유도를 보탰다 |
| cramer-lundberg-model | 깨지는 아래첨자를 모두 없앴다. 자본 조건 풀이 블록, 조정 계수 방정식의 뜻과 지수분포 해 유도, Lundberg 부등식의 마팅게일 계산과 정지 블록, Pareto 꼬리 적분을 보탰다 |
| local-time | 깨지는 아래첨자를 없앴다. Itô 공식 전개 블록, 긴 식 나누기, 등거리 블록 설명, 양수 부분 유도, 절댓값 Brown 운동의 국소 시간 2배 계산, Tanaka 방정식과 옵션 손익 블록, 걷기 귀환 횟수 계산을 보탰다 |
| martingale-representation-theorem | 조건부 기댓값과 표현 유도 블록, 직교성 논증과 등거리 블록, 여과 반례, 다차원 합, 비율 과정과 BSDE 설명을 보탰다 |
| malliavin-calculus | 적응되지 않은 경우의 발산 유도, 미분의 지시함수와 반사 원리 뜻, 혼돈 노름 확인, 생성자 유도, 민감도 공식 유도를 보탰다 |
| schramm-loewner-evolution | 깨지는 아래첨자를 모두 없앴다. 정규화 전개 블록, 스케일 논증, 위상 표의 뜻, 차원 예시를 보탰다 |
| semimartingales | 깨지는 아래첨자를 없앴다. 긴 블록 나누기, 유일성 증명 블록, 이차변동 설명, 분수 Brown 운동 예시, 국소 시간 항목 풀이를 보탰다 |
| skorokhod-embedding | 두 점 보조정리와 수치 예시, 확률과 평균 정지 시간 유도 블록, 증명 블록 확장, Azéma–Yor 동전 예시를 보탰다 |
| komlos-major-tusnady | 깨지는 아래첨자를 모두 없앴다. 분산 설명, 백만 걸음 수치 예시, 분위수 변환 설명, Borel–Cantelli 유도, 꼬리 조건 까닭을 보탰다 |
| root-embedding | Wald 등식으로 평균 정지 시간 계산, 분산 최소화 설명, 퍼텐셜 블록, 장애물 문제 블록 나누기와 초기값 설명을 보탰다 |
| skorokhod-problem | 깨지는 아래첨자를 없앴다. 조절자 블록, 세 조건 확인, 유일성 전개 블록, 립시츠 상수 2 설명, 정상 분포 수치 예시, 반사 확률미분방정식 블록을 보탰다 |
| slepian-lemma | 깨지는 아래첨자를 모두 없앴다. 차의 분산과 절댓값 평균 설명, 직교 확률 블록, 보간 경로와 부호 논증, 매끄러운 최댓값, Sudakov 수치 예시, 행렬 노름 블록 유도를 보탰다 |
| generic-chaining | 깨지는 아래첨자를 모두 없앴다. 꼬리 한계 블록, 덮개수 설명, 단계 크기의 까닭, 감마 2 합의 뜻과 예시 계산, 사슬 증분 블록, 합집합 한계 설명, Dudley 비교 설명을 보탰다 |
| gordon-inequality | 최대최소 유도를 블록으로 빼고 400 대 100 예시를 넣었다. Gauss 폭 설명, Z(s) 블록, 최소 특이값 증명의 증분 계산과 인수분해, 조건수 예시를 보탰다 |
| sparre-andersen-theorem | 깨지는 아래첨자를 모두 없앴다. 3/8 과 정규 상관 예시, 생성함수 등식 분해와 유도, u_200 근삿값, N_2 표, 기록 횟수 예시를 보탰다 |
| random-walk-wiener-hopf | 깨진 부등호 표기를 고치고 깨지는 아래첨자를 모두 없앴다. 근 고르기, 약한 사다리와 강한 사다리 구분, 인수 블록과 곱 검산을 보탰다 |
| generalized-arcsine-law | 깨지는 아래첨자를 모두 없앴다. 생성함수 등식에서 u 를 u^n 으로, 곱의 지수를 바로잡는 사실 오류를 고쳤다. 독립인 경우와 견주는 표, Beta 상수와 Stirling 유도를 보탰다 |
| special-semimartingales | 복합 Poisson 예시와 합 블록, 예측 가능성과 왼쪽 극한 설명, 유일성 증명과 이차 변동 블록을 보탰다 |
| semimartingale-characteristics | 깨지는 아래첨자를 지시함수 말풀이로 바꿨다. 예시 과정, 특성량 aligned 블록, 절단 함수를 바꾸는 예시, Ito 특성화 분해를 보탰다 |
| stable-distributions | 특성함수 로그 블록을 나누고 각 항을 풀었다. 척도 곱 블록, 이계도함수 까닭, 꼬리 블록과 좌우 비율을 보탰다 |
| regular-variation | Frechet 극한 블록과 n 이 백만일 때 2800 대 2600 예시, 표현 적분 블록, Karamata Tauber 블록 분해와 직관을 보탰다 |
| self-similar-processes | 깨지는 아래첨자 정의를 t 함수 표기로 바꿨다. 공분산 증명 블록, 상관 블록과 이계차분 설명, H 0.7 예시, Lamperti 블록과 OU 공분산을 보탰다 |
| statistical-dimension | 깨지는 아래첨자를 모두 없앴다. 극 원뿔과 Gauss 폭 부등식을 블록으로 빼고, Crofton 식의 이항계수 묶기, 상수의 넉넉함, l1 상한의 n 100 s 5 예시를 보탰다 |
| convex-gaussian-min-max-theorem | 바꿔 넣는 항과 u 에 대한 최대를 블록으로 유도하고, 큰 수의 법칙과 미분 단계, Gordon 증명의 두 과정과 증분 조건 설명, LASSO 예시를 보탰다 |
| stein-method | 부분적분과 Taylor 전개를 블록으로 나누고, Stein 해를 적분인자로 유도했다. n 100 에서 상한 0.3 대 실제 0.05 예시와 교환 쌍 유도를 보탰다 |
| fourth-moment-theorem | 2차 혼돈 예시를 k 100 에서 3.12 로 계산하고, Wiener 혼돈 설명, 누율과 전변동거리 예시, 증명의 E Ff(F) 유도를 블록으로 보탰다 |
| breuer-major-theorem | 깨지는 아래첨자를 없애고 Hermite 기호를 He 로 맞췄다. 상관 0.5 거듭제곱 예시, 생성함수 유도, 장기 의존 정규화 설명을 보탰다 |
| rosenblatt-process | 분산 유도와 고윳값 분해 설명, 자기유사성과 공분산 유도, 핵을 max 꼴로 다시 쓰고 누율과 Holder 연속성 블록을 보탰다 |
| hermite-processes | 예시를 목록으로 나누고 y 네제곱의 Hermite 전개, 핵의 지수, q 1 과 2 의 경우, H 와 상관 지수의 관계를 보탰다 |
| stochastic-differential-equations | log 변환 Ito 유도와 수익률 예시, Picard 반복의 차이 점화식, OU 정상분포 유도, Euler Maruyama 갱신 블록과 강 약 수렴 예시를 보탰다 |
| backward-sdes | 한 줄 블록 수식을 모두 나누고 T 1 예시와 할인 예시, 존재 증명과 비교 정리 블록, 비선형 Feynman Kac 확인 예시를 보탰다 |
| bessel-processes | 정의의 Brown 운동 블록, Ito 유도, 척도함수 확인, 3차원에서 1 부터 0.5 에 닿을 확률 0.5 예시와 CIR 치환 설명을 보탰다 |
| doob-h-transform | 확률 합이 1 인 블록, 곱의 미분 블록, 경로 확률 소거와 1 에서 4 까지 예시, 합성의 조화 조건 설명을 보탰다 |
| feynman-kac | 깨지는 아래첨자 두 곳을 없앴다. 소멸 인자 D 를 먼저 정의해 해를 두 줄로 나누고, x 2 에서 5 가 되는 예시, 생존 확률 예시, 일반 경우 증명의 곱의 미분 블록, 이산 대응 예시를 보탰다 |
| black-scholes-equation | 한 줄 블록 수식을 모두 나누고, 무위험 포트폴리오에서 mu 가 지워지는 계산, 콜 공식 두 항의 뜻, 열방정식 변환의 이유, 델타 0.54 예시를 보탰다 |
| american-options | 격자 계산을 블록으로 빼고, 콜 조기 행사 증명을 Jensen 단계별 블록으로 나눴다. 영구 풋의 r 0.05 예시와 특성방정식 인수분해, 평활 맞춤 풀이를 보탰다 |
| asian-options | 깨지는 아래첨자를 모두 없앴다. 기하평균 로그의 평균과 분산 유도, 대조 변수가 오차를 줄이는 까닭과 40 분의 1 계산, 축약 변수 x 의 뜻을 보탰다 |
| bachelier-model | 퍼센트 표기를 소수로 바꾸고 예시를 목록으로 나눴다. 가격 공식 적분 유도, 풋 관계의 근거, sigma N 과 sigma F 대응 설명을 보탰다 |
| barrier-options | 반사로 81 이 나오는 까닭과 보정 인자 설명, 소멸 발효 목록, 장벽에서 공식이 0 이 되는 확인, 이산 감시 89.3 예시를 보탰다 |
| binomial-options-pricing-model | 깨지는 아래첨자를 없애고 위아래 가격 기호를 V k u 꼴로 바꿨다. 무차익 조건의 이유, q 유도, 닫힌 꼴의 4 9 가중치, 수렴용 배율 블록을 보탰다 |
| black-formula | 깨지는 아래첨자를 없앴다. 선물 표류가 0 인 까닭, d1 d2 의 뜻, 이자를 두 번 세는 문제, T 선도 측도 가격 블록, 캡렛 계산을 보탰다 |
| change-of-numeraire | 보수 분해를 블록으로 빼고, 주식 측도에서 확률을 쓰는 까닭, 은행 계좌 경우의 확인, 밀도 정리 증명 블록, 표류가 sigma 제곱만큼 커지는 유도를 보탰다 |
| cox-ingersoll-ross-model | 수익률을 표로 정리하고 퍼센트를 소수로 바꿨다. Feller 조건의 차원 2 근거, 평균식의 근거, 채권 가격 상미분방정식의 계수 비교, 극한 수익률 유도를 보탰다 |
| fokker-planck | 적률 식과 부분적분을 블록으로 빼 전후를 보였다. 정의의 긴 블록을 나눴고, 상대엔트로피 수렴 비율을 e^(-2 lambda t) 로 바로잡고 근거를 적었다. 회전 성분의 조건과 시간역전 식의 b 상수 전제를 고쳤다 |
| freidlin-wentzell | 잡음 증분의 정규 밀도로 작용범함수의 1/2 이 나오는 까닭을 보탰다. 준퍼텐셜 예의 적분을 블록으로 빼고 T 무한대 극한임을 적었다. 축약 원리의 하한을 블록으로 뺐다 |
| garman-kohlhagen-model | 아래첨자 표기와 퍼센트를 고쳤다. 배당 주식 비유로 표류가 금리 차인 까닭, d1 계산, 대칭식의 K 와 S0 의 뜻, 나비 호가의 정의를 보탰다 |
| geometric-brownian-motion | 칸별 로그 전개와 Itô 공식 계산을 블록으로 빼고 두 곳의 시그마 제곱 절반이 같은 것임을 적었다. 평균과 중앙값이 갈리는 까닭을 보탰다 |
| implied-volatility | 아래첨자 표기와 퍼센트를 고쳤다. C_BS 의 고정 인자, k 와 w 의 예, 등가격 근사의 일차 전개 블록, Lee 공식의 p 를 먼저 정의하도록 고쳤다 |
| langevin-dynamics | 관성 방정식을 줄로 나누고 각 항의 뜻을 적었다. 확률흐름이 0 이 되는 계산과 이산 연쇄의 정상분산 풀이를 블록으로 보였다 |
| local-volatility | 아래첨자 표기와 퍼센트를 고쳤다. 나비 넓이 25 의 출처, 만기 차분의 근거, Breeden–Litzenberger 의 한 번 미분 단계, Dupire 유도의 적분 블록, 국소 기울기가 두 배인 까닭을 보탰다 |
| cev-model | 아래첨자 표기와 퍼센트를 고쳤다. 탄력성 정의를 블록으로, 내재 변동성 근사를 두 줄로 나눴다. 주된 값의 예와 기울기 유도, 0 도달 확률 식의 출처를 보탰다 |
| longstaff-schwartz | 아래첨자 표기를 고쳤다. 행사값 0.13 의 계산, 할인 인자 D 의 뜻, 회귀 단계의 y 정의, 가격 어림 블록, 유럽형과의 차이의 뜻, 쌍대식의 M0=0 조건을 보탰다 |
| margrabe-formula | 아래첨자 표기와 퍼센트를 고쳤다. 비율 분산의 근거, 측도 변환 전후 블록, 비율의 확률미분방정식 블록, 1 차 동차의 뜻과 Euler 정리 블록을 보탰다 |
| martin-boundary | 조화함수의 뜻과 2 의 -x 제곱이 조화함수인 계산, 방문 횟수 비의 극한, h 변환 뒤 확률을 블록으로 보탰다. 일시적의 뜻, 콤팩트화에서 점열이 무한히 멀어진다는 조건, 극소인 까닭을 적었다 |
| mean-field-games | 균형 식과 상태 방정식을 블록으로 빼고, 최적 속도가 기울기의 반대인 계산을 보탰다. 해변 예의 단조성 계산과 유일성 증명의 등식을 줄마다 적었다 |
| merton-credit-model | 아래첨자 표기와 퍼센트를 고쳤다. 정의 식을 줄로 나누고, 스프레드가 1 년 근처에서 가장 큰 까닭, 주식 변동성 관계의 Itô 근거, 부도 거리 블록을 보탰다 |
| credit-valuation-adjustment | 아래첨자 표기와 퍼센트를 고쳤다. 근삿값 0.064 와 정확한 값 0.063 이 다른 까닭, 할인 인자와 회수율의 뜻, 2/3 의 근거, 상계 예를 보탰다 |
| merton-jump-diffusion | 아래첨자 표기와 퍼센트를 고쳤다. k 와 기호 정의를 블록으로 나누고, 가격 공식의 조건부 평균과 Poisson 가중치가 모이는 계산을 보탰다 |
| kou-model | 아래첨자 표기를 고쳤다. 무기억성 계산 블록, 예의 zeta 값, 첫 통과 시각 Laplace 변환의 닫힌 식(Kou–Wang)과 b 가 0 일 때의 점검을 보탰다 |
| ornstein-uhlenbeck-process | 분산 고정점 풀이, 곱 규칙 전후, 공분산 계산, 생성작용소의 뜻과 정상 밀도가 Fokker–Planck 우변을 지우는 계산을 블록으로 보탰다 |
| poisson-boundary | 축약 낱말과 거리의 뜻, 1/3 의 근거를 적고 h 값 블록을 줄로 나눴다. Choquet–Deny 증명의 빠진 단계와 점근 엔트로피 블록을 보탰다 |
| quadratic-bsdes | 보험료 Y0 계산, 지수 변환의 Itô 계산, Cole–Hopf 변환에서 이차 항이 지워지는 계산을 블록으로 보탰다 |
| rate-of-escape | 한 줄 블록 수식을 줄로 나누고, 공의 원소 수 2 곱하기 3 의 n 제곱 빼기 1 과 Guivarc'h 증명의 엔트로피 나누기 근거를 보탰다 |
| reduced-form-credit-models | 퍼센트와 아래첨자 표기를 고쳤다. 생존확률 블록, 회수율을 손실률로 읽는 근거, 조건부 생존확률과 부도 가능 채권의 조건부 계산 블록을 보탰다 |
| reflected-bsdes | 금리를 소수로 고치고 유럽 풋의 BSDE 블록, 장벽 위에서 증가 과정이 맞춰지는 계산, ess sup 표기와 장애물 PDE 를 줄로 나눴다. 블록 끝에 붙은 문장을 떼었다 |
| rough-paths | 아래첨자 표기를 고쳤다. 반복 적분의 성분 계산, Chen 관계의 뜻, 지수 2 alpha 의 근거, Itô 와 Stratonovich 대각 성분 차이를 블록으로 보탰다 |
| path-signatures | 아래첨자 표기를 고쳤다. 텐서 곱의 성분 블록, 첨자열 성분의 정의, 직선 조각의 지수 서명이 나오는 근거, 두 꺾은선의 2 단 성분 계산을 보탰다 |
| stochastic-exponential | 퍼센트와 아래첨자 표기를 고쳤다. 로그 전개 블록, 세 합의 극한, 도약 인수의 뜻, Itô 계산의 편도함수, Yor 공식의 곱 규칙 계산, 확률 로그 블록을 보탰다 |
| subexponential-distributions | Pareto 예의 합 꼬리 비를 수치 적분으로 보이고, 최댓값 꼬리 전개, 지수보다 무거운 꼬리의 곱 블록, Kesten 부등식을 쓰는 까닭, Pollaczek–Khinchine 공식의 기하분포를 적었다 |
| svi-parametrization | 퍼센트와 아래첨자 표기를 고쳤다. k 가 0 일 때의 값, 날개 기울기의 점근 블록, 최솟값 유도, 예시 곡선이 나비 조건을 만족함을 보탰다 |
| total-variation-distance | 아래첨자 표기를 고쳤다. 한 번 던질 때 성공 확률 계산, 초과분과 부족분이 같은 근거, 최솟값 함수 항등식, 결합 부등식과 검정 오류 블록, Pinsker 의 동전 예, 곱측도 블록을 보탰다 |
| coupling | 아래첨자 표기를 고쳤다. 독립 결합의 불일치 확률 블록, 주변분포 조건의 뜻, 겹치는 부분의 밀도, 연쇄의 시작 분포, 분위수 결합의 근거를 보탰다 |
| hellinger-distance | 아래첨자 표기를 고쳤다. 전변동거리 블록, Bhattacharyya 계수로 바꾸는 전개, 곱분포 계산, 세 부등식과 KL 부등식의 유도, Fisher 정보 근사 블록을 보탰다 |
| mixing-time | 쿠폰 수집 합집합 상한 블록, 정의 블록 분리, 상태 둘 예의 표, 볼록성 논증, 하위곱성과 d 비교 블록을 보탰다. n=100 결합 상한 599 와 정확한 값 275 를 비교했고, 예시 표의 cycle 과 riffle 값을 바로잡았다 |
| path-coupling | 아래첨자 표기를 고쳤다. 색칠 결합의 경우 나누기, 기대 거리 블록, 사슬 부등식과 Markov 부등식 블록, Delta 3, q 7, n 100 예, 거친 Ricci 곡률 블록을 보탰다 |
| skorokhod-representation | 개요 격자를 고쳤다. Y_n 분포의 근거, 올림 차 블록, 대표 조건 블록, 분위수 정의의 뜻, F 역함수의 분포 증명, 연속점을 쓴 수렴 증명을 보탰다 |
| stochastic-dominance | 평균 보존 퍼짐 예의 적분 분포함수 차를 구간별 블록으로 보였고, C 가 A 를 지배하는 근거와 min(X,t) 기댓값 유도 블록을 보탰다 |
| martingale-optimal-transport | 인라인 분수를 풀었다. 최소 결합을 표로 보이고 평균과 주변분포 검산을 적었으며, 범위가 유한 선형계획의 해임을 밝혔다. 정의 블록 분리, 조건부 Jensen 블록, 쌍대 문제 블록을 보탰다 |
| left-curtain-coupling | 아래첨자 표기를 고쳤다. 결합을 표로 보이고 평균 검산, 그림자 조건의 뜻, 제한 측도의 뜻, 왼쪽 단조성의 말 풀이, 세제곱 기댓값 블록, c_xyy 미분 순서를 보탰다 |
| variance-gamma-model | 퍼센트와 아래첨자 표기를 고쳤다. 초과 첨도 유도 블록, 감마 모양과 척도, omega 의 검산, 조건부 특성함수와 Laplace 변환 대입, 분산 분해를 보탰다 |
| variance-swaps | 퍼센트와 아래첨자 표기를 고쳤다. Itô 공식 블록, 내재 변동성 곡선의 식과 적분 범위, Carr–Madan 분해 줄 나누기와 뜻, 날개를 늘린 값, 도약 오차의 전개 블록을 보탰다 |
| vasicek-model | 퍼센트와 아래첨자 표기를 고쳤다. 수익률을 표로 보이고 분포 블록, 적분 분산 블록, 극한의 근거를 보탰다. CIR 비교를 같은 장기 변동성 조건으로 다시 계산해 0.0002 이하로 바로잡았다 |
| heath-jarrow-morton | 퍼센트와 아래첨자 표기를 고쳤다. 순간 선도금리의 뜻, 로그 가격 미분 블록과 Itô 보정의 근거, Ho–Lee 적분 과정, Hull–White 블록을 보탰다 |
| libor-market-model | 퍼센트와 아래첨자 표기를 고쳤다. 할인채 가격, Black 공식의 수치 과정, 표류항 계산, 측도 변환 비율, 연금과 스왑금리 블록을 보탰고 Rebonato 근사를 풀어 썼다 |
| bermudan-swaptions | 퍼센트와 아래첨자 표기를 고쳤다. 연금과 스왑금리, 행사 가치, 역귀납 블록을 나누고 세 가격을 표로 견줬다. 쌍대 상한의 뜻을 보탰다 |
| weibull-distribution | 퍼센트를 소수로 바꾸고 로그 근사를 블록으로 뺐다. 위험률과 누적 위험률의 관계, 지수분포 변환, 적률 유도, 약한 고리 극한을 블록으로 보탰다 |
| rayleigh-distribution | 인라인 분수를 풀었다. 극좌표 적분 과정, 밀도 유도, 적률과 중앙값과 최빈값의 근거, 최대가능도 미분 과정, 무작위 위상 합의 분산 근거를 보탰다 |
| cramer-decomposition | 특성함수 분해를 블록으로 뺐다. 꼬리 부등식의 근거, Hadamard 꼴에서 세 계수를 정하는 과정을 보탰다 |
| weitz-algorithm | C4 뿌리 비 계산과 분배함수 곱을 블록으로 뺐다. 채운 잎과 비운 잎의 비, 곱의 각 인수가 나온 경로를 풀어 썼다 |
| spectral-independence | 아래첨자 표기를 고쳤다. 영향 행렬 성분 계산을 블록으로 빼고, 공분산과의 관계 유도, 고유벡터 확인, 간격 하한 계산을 보탰다. 실제 간격 0.138 을 확인했다 |
| plancherel-measure | 아래첨자 표기를 고쳤다. 제곱합 등식과 갈고리 길이 꼴을 블록으로 빼고 (2,1) 예시와 성장 확률의 대각표 수를 보탰다. 첫 행 끝이 놓이는 좌표를 밝혔다 |
| hormander-theorem | 위치 적분과 공분산 계산을 블록으로 보탰다. 생성자를 L 의 꼴로 맞추는 벡터장과 확률미분방정식을 블록으로 뺐다 |
| whittle-index | 평균 비용 차를 블록으로 빼고 센서 세 개의 지표를 표로 견줬다. 최적 범위를 블록으로 빼 지표 가능성의 근거를 풀어 썼다 |
| wigner-semicircle | Catalan 수를 m=2 의 두 경로로 보였다. 적률, Stieltjes 변환, 역변환을 블록으로 빼고 짝수 적률 값을 적었다. 아래첨자 표기를 고쳤다 |
| free-probability | 가환일 때와 자유일 때의 혼합 적률을 견줘 m_4 가 2 와 3 으로 갈리는 것을 보였다. R 변환과 자유 중심극한정리의 척도를 블록으로 풀었다 |
| marchenko-pastur | 표본 공분산과 경험적 스펙트럼 분포를 블록으로 정의했다. 밀도를 aligned 로 나누고 Narayana 적률 예시를 보탰다. 1 위 질량을 약 0.42 로 바로잡았다 |
| tracy-widom | 끝점 근처 고윳값 개수의 적분을 블록으로 보였다. Fredholm 행렬식을 급수로 풀고 꼬리 점근식을 나눴다. TW 표기를 고쳤다 |
| baik-deift-johansson | 적률 기댓값을 블록으로 뺐다. n=1000 의 평균과 표준편차 계산을 적고 θ 와 n 의 척도 관계를 풀었다. TW 표기를 고쳤다 |
| hammersley-process | 상수 c=2 를 면적 보존과 입자 흐름으로 유도하는 블록을 보탰다. TW 표기를 고쳤다 |
| kpz-universality | 마지막 통과 시간 예시와 TASEP 보존 방정식, 확률 열방정식을 블록으로 뺐다. Cole–Hopf 변환이 KPZ 꼴을 주는 까닭과 직선 해의 확인을 보탰다 |
| regularity-structures | KPZ 와 Φ⁴ 방정식을 블록으로 뺐다. 기댓값이 ε 에 반비례하는 까닭과 곱의 정확도 공식의 근거를 풀었다 |
| stochastic-quantization | Langevin 방정식을 블록으로 빼고 시간 척도를 맞추는 미분을 보였다. 분산이 차원마다 다르게 발산하는 적분과 3 차원 상수의 두 부분을 풀었다 |
| hypocoercivity | 에너지와 xp 의 미분을 단계별로 보이고 교차항을 누르는 부등식을 보탰다. 특성방정식과 감쇠율 수치 예시를 넣고 수식 블록을 줄을 나눠 정리했다 |
| log-sobolev-inequality | 직관을 Poincaré 부등식에서 엔트로피 계산까지 블록으로 풀고 t=3 의 수치를 넣었다. Herbst 논법, 텐서화, 초축약성, 엔트로피 감쇠를 단계별 블록으로 보였고 아래첨자 표기를 고쳤다 |
| talagrand-transport-inequality | 분산 예시의 비용을 유도하고 부등식이 log s ≤ s−1 로 줄어듦을 보였다. 1 차원 증명을 여러 블록으로 나누고 Marton 논법과 Bobkov–Götze 변분식을 블록으로 뺐다 |
| wright-fisher-model | 이형접합도 감소를 E[X(N−X)] 계산으로 보이고 고정 시간이 유한한 까닭을 적었다. 2N log 2 와 r=2 고정 확률의 수치를 넣었다 |
| kingman-coalescent | 경쟁하는 시계로 E[T_j] 를 블록으로 유도하고 T_MRCA 와 가지 길이의 평균을 망원급수로 보였다. Watterson 추정량을 블록으로 뺐다 |
| ewens-sampling-formula | 경쟁 비율 θ/(θ+i−1) 을 블록으로 빼고 k=3 의 표를 넣었다. 분할 하나의 확률과 개수를 나눠 유도하고 순환 개수 계산에서 회전으로 나누는 까닭을 적었다 |
| kingman-representation-theorem | 손님 셋의 확률 표와 점근 빈도 블록을 넣었다. 색칠, 같은 블록 판정, 두 번호가 같은 블록에 들 확률이 제곱합인 까닭을 풀고 아래첨자 표기를 고쳤다 |
| lambda-coalescent | 합쳐지는 비율의 적분을 블록으로 빼고 x^−2 인자와 지수 k−2 의 뜻을 적었다. Bolthausen–Sznitman 의 γ_b 를 블록으로 유도하고 γ_3 을 직접 확인했다 |
| moran-model | 고정 확률의 점화식과 등비급수 비를 블록으로 보이고 r=2 의 수치를 넣었다. 중립 고정 시간과 이형접합도 감소를 생성자 계산으로 풀었다 |
| moran-on-graphs | 줄의 늘고 줄어드는 세기 계산을 풀고 Moran 고정 확률을 블록으로 뺐다. 행과 열의 합이 1 이면 나가는 가중치와 들어오는 가중치가 같음을 블록으로 보였다 |
| poisson-dirichlet-distribution | 막대 꺾기를 줄을 나눠 적고 가장 긴 순환의 확률을 n!/k 계산으로 유도했다. θ^(n) 정의와 제곱합 기댓값의 등비급수를 블록으로 풀었다 |
| tajima-d | a_1, θ_W 와 상수들을 한 줄씩 블록으로 나누고 n=4 수치 예로 D 를 끝까지 계산했다. 단위 가지 길이당 θ/2 에서 E[S] 를 유도했다 |
| wright-fisher-diffusion | 퍼센트를 배수로 바꾸고 E[Δp] 와 분산, 테일러 전개, 고정 시간의 부분분수 적분, 정상 밀도를 블록으로 풀었다 |
| heston-model | 깨진 아래첨자와 퍼센트를 없애고 평균 회귀 반감기, Feller 조건, PDE, 특성함수 정의를 블록으로 나눠 설명했다 |
| sabr-model | 퍼센트를 소수로 바꾸고 A, z, x(z), c 를 먼저 정의한 뒤 근사식을 세 인수로 나눠 설명했다. ATM 과 β=1 환원을 유도했다 |
| stochastic-local-volatility | 깨진 아래첨자를 없애고 레버리지 비율을 블록으로 뺐다. Gyöngy 정리와 Fokker-Planck 비율의 뜻을 문장으로 풀었다 |
| zakai-equation | 지수 전개와 정규화, Kallianpur-Striebel, Kushner-Stratonovich 식을 줄을 나눠 적고 혁신 과정을 블록으로 정의했다 |
| wonham-filter | 예측과 Bayes 갱신을 블록으로 전개해 주방정식을 유도하고 N=2 로 확인했다. 양수성 ODE 를 블록으로 뺐다 |
| zero-range-process | 깨진 아래첨자를 없애고 Z(φ), 정상 분포 예, 유입 유도, R(φ), 임계 밀도를 블록으로 풀었다. g=1+b/k 의 수렴 조건을 유도했다 |

## 남긴 문제 (아이겐이 정할 것, 다음 회차 후보)

