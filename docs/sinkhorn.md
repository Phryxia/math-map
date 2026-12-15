# Sinkhorn 알고리즘

# 개요

**Sinkhorn 알고리즘(Sinkhorn algorithm)** 은 엔트로피 항을 더한 [최적 수송](optimal-transport.md) 문제의 해를, [행렬](matrices.md)의 행과 열의 척도를 번갈아 맞추는 반복으로 구하는 알고리즘이다. 창고 $n$ 곳의 물건을 상점 $n$ 곳으로 옮기는 가장 싼 계획은 선형계획으로 구할 수 있지만, 계산에 $\tilde O(n^3)$ 이 들고 비용을 조금 바꾸면 해가 다른 꼭짓점으로 건너뛴다. Sinkhorn 알고리즘은 엔트로피 항으로 해를 $\mathrm{diag}(u)\thinspace K\thinspace\mathrm{diag}(v)$ 꼴로 고정하고, 행의 합과 열의 합을 번갈아 맞추는 행렬-벡터 곱만으로 $u,v$ 를 찾는다.

# 직관

이산 Kantorovich 최적 수송 문제는 선형계획이다. $n$ 개 점에 대해 $\tilde O(n^3)$ 이 든다. 최적해가 심플렉스의 꼭짓점이라 입력을 조금 흔들면 해가 다른 꼭짓점으로 건너뛰고, 비용을 입력의 함수로 보면 미분가능하지 않다.

주변분포 제약은 행 합과 열 합, 곧 $n+m$ 개의 선형 등식이고 미지수 $P_{ij}$ 는 $nm$ 개다. 비용 $\langle C,P\rangle$ 가 $P$ 에 선형이면 최적 계획은 볼록집합의 꼭짓점에 놓이므로 $nm$ 개 성분 가운데 어느 것이 $0$ 인지를 골라야 한다. 다음 엔트로피를 목적함수에서 $\varepsilon$ 배로 빼면 목적함수가 [강볼록](convexity.md)해진다.

$$
H(P)=-\sum_{ij}P_{ij}(\log P_{ij}-1)
$$

이 항을 성분마다 미분하면 $\log P_{ij}$ 가 나온다. 승수 $f_i,g_j$ 를 붙인 일계 조건을 $P_{ij}$ 에 대해 풀면 해가 다음처럼 첨자마다 곱으로 갈라진다.

$$
P_{ij}=e^{f_i/\varepsilon}\thinspace e^{-C_{ij}/\varepsilon}\thinspace e^{g_j/\varepsilon}
$$

미지수가 $n+m$ 개로 줄고 남은 일은 두 벡터를 주변분포에 맞추는 것이다.

$\varepsilon$ 이 비용과 엔트로피의 가중치를 정한다. $\varepsilon\to0$ 이면 엔트로피 항이 사라져 원래 최적 계획으로 돌아가고, $\varepsilon\to\infty$ 이면 엔트로피가 비용을 눌러 질량이 최대로 퍼진 독립 결합 $a\thinspace b^\top$ 이 된다. 작은 $\varepsilon$ 이 정확한 값을 주지만 $e^{-C_{ij}/\varepsilon}$ 의 성분 사이 비가 극단이 되어 반복 수가 늘어난다.

# 정의

## 엔트로피 정규화 최적 수송

$a\in\Delta_n$ 과 $b\in\Delta_m$ 을 확률벡터, 성분이 음이 아닌 $n\times m$ 행렬 $C$ 를 비용행렬이라 하자. $\Pi(a,b)$ 는 다음 조건을 만족하는 행렬 $P$ 의 집합이다.

$$
P\ge0,\quad P\mathbf1=a,\quad P^\top\mathbf1=b
$$

엔트로피 정규화 최적 수송은 다음 최소화 문제다.

$$
\mathrm{OT_\varepsilon}(a,b)=\min_{P\in\Pi(a,b)}\thinspace \langle C,P\rangle+\varepsilon\thinspace\mathrm{KL}\big(P\thinspace\Vert\thinspace a\otimes b\big)
$$

기준측도를 $K=e^{-C/\varepsilon}$ 로 잡느냐 [곱측도](product-measure.md) $a\otimes b$ 로 잡느냐는 상수 차이이고 최적해 $P^\star$ 는 같다. 아래에서는 곱측도 규약을 쓴다. 목적함수가 강볼록하고 $\Pi(a,b)$ 가 콤팩트 볼록집합이므로 최소점이 유일하다.

## 쌍대 문제

제약에 승수 $f\in\mathbb R^n$ 과 $g\in\mathbb R^m$ 을 붙이고 $P$ 에 대해 최소화하면 제약 없는 매끄러운 다음 문제가 나온다.

$$
\max_{f,g}\thinspace \langle f,a\rangle+\langle g,b\rangle-\varepsilon\sum_{i,j}a_ib_j\thinspace e^{(f_i+g_j-C_{ij})/\varepsilon}
$$

최적해는 다음과 같다.

$$
P^\star_{ij}=a_ib_j\thinspace e^{(f_i+g_j-C_{ij})/\varepsilon}
$$

각 변수에 대한 일계 조건이 주변분포 조건이다. 이 조건을 $f$ 와 $g$ 에 대해 각각 풀면 다음 두 식이 된다.

$$
f_i=-\varepsilon\log\sum_jb_j\thinspace e^{(g_j-C_{ij})/\varepsilon}
$$

$$
g_j=-\varepsilon\log\sum_ia_i\thinspace e^{(f_i-C_{ij})/\varepsilon}
$$

**Sinkhorn 반복(Sinkhorn iteration)** 은 이 두 식을 번갈아 적용하는 반복이고, 쌍대 문제의 블록 좌표 상승법(block coordinate ascent)이다. 곱 형태로는 $u\leftarrow a/(Kv)$ 와 $v\leftarrow b/(K^\top u)$ 이고 $P=\mathrm{diag}(u)\thinspace K\thinspace\mathrm{diag}(v)$ 다.

$a=b=(1/2,1/2)$, $\varepsilon=1$ 이고 비용행렬이 다음과 같다고 하자.

$$
C=\begin{pmatrix}0&1\cr 1&0\end{pmatrix}
$$

그러면 $K$ 는 다음과 같다.

$$
K=\begin{pmatrix}1&e^{-1}\cr e^{-1}&1\end{pmatrix}
$$

$v=(1,1)$ 에서 시작하면 $u=a/(Kv)\approx(0.366,0.366)$ 이고, 다음 $v=b/(K^\top u)=(1,1)$ 로 돌아오므로 반복이 멈춘다. 결과는 대각 성분 $0.366$, 비대각 성분 $0.134$ 인 계획이다. 엔트로피 항이 없는 최적 계획은 대각에만 $1/2$ 씩 놓여 비용이 $0$ 이고, 이 계획의 비용은 $\langle C,P\rangle\approx 0.269$ 다.

## 로그 영역 반복

$\varepsilon$ 이 작으면 $K_{ij}=e^{-C_{ij}/\varepsilon}$ 이 부동소수점에서 $0$ 이 되고 $Kv$ 로 나누는 곳이 $0$ 으로 나누기가 된다. 비용의 최댓값이 $C_{\max}$ 일 때 커널의 최솟값이 $e^{-C_{\max}/\varepsilon}$ 이므로 배정도에서도 그렇다. 로그 형태를 쓰되 $\log\sum\exp$ 를 다음처럼 최댓값을 빼고 계산하면 이 문제가 사라진다.

$$
\mathrm{LSE}(z)=z_{\max}+\log\sum_k e^{z_k-z_{\max}}
$$

지수의 인자가 항상 $0$ 이하라 오버플로가 없고, 한 항이 정확히 $1$ 이라 합이 $0$ 이 되지 않는다. 대가는 $\exp$ 와 $\log$ 호출이 늘어 행렬 곱의 이점을 일부 잃는 것이다.

## Sinkhorn 발산

$\varepsilon\gt 0$ 이면 $\mathrm{OT_\varepsilon}(a,a)\gt 0$ 이라 자기 자신까지 거리가 $0$ 이 아니다. 이 상수를 빼낸 다음 값이 **Sinkhorn 발산(Sinkhorn divergence)** 이다[^1].

$$
S_\varepsilon(a,b)=\mathrm{OT_\varepsilon}(a,b)-\frac12\mathrm{OT_\varepsilon}(a,a)-\frac12\mathrm{OT_\varepsilon}(b,b)
$$

$S_\varepsilon(a,a)=0$ 이 정의에서 따라 나오고, $S_\varepsilon(a,b)\ge0$ 이며 $a=b$ 일 때만 $0$ 이다. 두 번의 추가 Sinkhorn 실행이 비용의 전부다.

# 성질

## 수렴

반복은 $u$ 를 양수 벡터의 사영공간에서 움직이고, 그 공간의 거리가 다음 **Hilbert 사영 거리**다.

$$
d_H(u,w)=\log\max_{i,j}\frac{u_iw_j}{u_jw_i}
$$

정리(Franklin–Lorenz). $K$ 의 성분이 모두 양수이면 Sinkhorn 반복은 Hilbert 사영 거리에서 선형 수렴한다. 축약비는 다음과 같다.

$$
\lambda=\frac{\sqrt\eta-1}{\sqrt\eta+1}
$$

여기서 $\eta$ 는 다음 값이다.

$$
\eta=\max_{i,j,k,l}\frac{K_{ik}K_{jl}}{K_{jk}K_{il}}
$$

$K=e^{-C/\varepsilon}$ 이면 $\eta=e^{\Delta/\varepsilon}$ 이고 $\Delta$ 는 $C_{jk}+C_{il}-C_{ik}-C_{jl}$ 의 최댓값이다.

$\lambda=\tanh\negthinspace\big(\Delta/4\varepsilon\big)$ 로 정리된다. $\varepsilon$ 이 크면 $\lambda\approx\Delta/4\varepsilon$ 로 빠르고, $\varepsilon\to0$ 이면 $\lambda\to1-2e^{-\Delta/2\varepsilon}$ 이라 필요한 반복 수가 $e^{\Delta/2\varepsilon}$ 규모로 폭증한다.

정규화 없는 최적 수송을 $\delta$ 오차로 풀려면 $\varepsilon\sim\delta/\log n$ 을 잡아야 하고, 전체 복잡도는 $\tilde O(n^2/\delta^3)$ 이다. 선형계획의 $\tilde O(n^3)$ 과 견주면 정밀도를 낮게 잡을수록 유리하다.

## 교대 사영

$K=e^{-C/\varepsilon}$ 를 기준측도로 잡으면 목적함수는 [KL divergence](kl-divergence.md)(Kullback–Leibler) $\mathrm{KL}(P\thinspace\Vert\thinspace K)$ 의 $\varepsilon$ 배와 상수만큼 다르고, 제약 집합은 다음 아핀집합 두 개의 교집합이다.

$$
\mathcal C_1=\lbrace P:P\mathbf 1=a\rbrace
$$

$$
\mathcal C_2=\lbrace P:P^\top\mathbf 1=b\rbrace
$$

반복의 한 단계는 $\mathcal C_1$ 에 대한 KL 사영이고 다음 단계는 $\mathcal C_2$ 에 대한 KL 사영이다. 아핀집합에 대한 [Bregman divergence](bregman-divergence.md) [교대 사영](alternating-projections.md)이 교집합으로 수렴한다는 정리가 이 반복의 수렴을 보인다.

## 편향의 크기

매끄러운 분포에서 다음이 성립한다.

$$
\mathrm{OT_\varepsilon}(a,b)-\mathrm{OT_0}(a,b)=O\big(\varepsilon\log\frac1\varepsilon\big)
$$

$S_\varepsilon$ 은 앞선 항들이 상쇄되어 $\varepsilon$ 의 더 높은 차수로 접근하므로, 같은 $\varepsilon$ 에서 더 정확하고 같은 정확도를 더 큰 $\varepsilon$ 으로 얻어 반복 수도 줄어든다.

$S_\varepsilon$ 은 $\varepsilon\to0$ 에서 최적 수송 비용으로, $\varepsilon\to\infty$ 에서 커널 $-C$ 로 정의되는 최대평균불일치(maximum mean discrepancy, MMD)로 수렴해 두 극한을 보간한다.

## 미분가능성

쌍대 문제의 포락선 정리에서 다음 기울기가 나온다.

$$
\nabla_a\mathrm{OT_\varepsilon}(a,b)=f^\star
$$

여기서 $f^\star$ 는 $a$ 로 가중한 평균이 $0$ 이 되도록 정규화한 최적 쌍대 변수다. 최적 쌍대 변수가 곧 기울기이므로 반복을 되짚어 미분할 필요가 없다. 반복 전체를 [자동미분](automatic-differentiation.md)할 수도 있지만, 수렴한 지점에서는 위 식이 메모리와 정확도 양쪽에서 낫다.

## 정규화의 한계

- $\mathrm{OT_\varepsilon}$ 은 삼각부등식을 만족하지 않는다. $S_\varepsilon$ 도 일반적으로 거리가 아니고, 양정성과 볼록성, 약수렴의 거리화만 보장된다.
- $\varepsilon$ 을 줄이면 정확해지지만 반복이 지수적으로 늘고 조건수가 나빠진다. $\varepsilon$ 을 크게 시작해 줄여 가는 어닐링이 표준 대응이다.
- 유한 반복에서 얻은 $P$ 는 한쪽 주변분포만 정확하므로, 근사 계획을 쓰려면 반올림 단계가 따로 필요하다.

# 활용

- 생성모형의 손실함수. 표본 집합 두 개 사이의 거리를 미분가능하게 재야 할 때 $S_\varepsilon$ 을 쓴다. 적대적 학습 없이 분포를 맞추므로 학습이 안정적이다.
- 영역 적응과 색 이전. 서로 다른 분포의 표본을 대응시키는 문제가 수송 계획이며, 부드러운 계획이 잡음에 강하다.
- 단세포 유전체학. 서로 다른 시점에 측정한 세포 집단을 잇는 궤적 추론이 수송 문제로 세워지고, 규모 때문에 Sinkhorn 이 쓰인다.
- 미분가능한 정렬과 순위. 치환행렬의 볼록완화가 이중확률행렬이므로 Sinkhorn 을 부드러운 정렬로 쓴다. 순위 기반 손실함수를 신경망에 넣을 때 이 방법을 쓴다.
- 행렬 균형화. 양수 행렬을 이중확률행렬로 만드는 고전적 문제가 $\varepsilon=1$ , $C=-\log K$ 인 특수한 경우이며, Sinkhorn 의 1964년 원논문의 문제다.

[^1]: Marco Cuturi, *Sinkhorn Distances: Lightspeed Computation of Optimal Transport*, NeurIPS 2013 이 정규화와 반복을 최적 수송에 도입했다. 수렴 비율은 J. Franklin, J. Lorenz, *On the scaling of multidimensional matrices*, Linear Algebra Appl. 114–115 (1989), 717–735. Sinkhorn 발산의 양정성과 거리화는 J. Feydy 외, *Interpolating between Optimal Transport and MMD using Sinkhorn Divergences*, AISTATS 2019. 복잡도 Õ(n²/δ³) 은 J. Altschuler, J. Weed, P. Rigollet, NeurIPS 2017.

# 연관 문서

## 선수지식

- [최적 수송](optimal-transport.md)
- [KL divergence](kl-divergence.md)

## 더 알아보기

- [불균형 최적 수송](unbalanced-optimal-transport.md)
- [연산자 척도화](operator-scaling.md)

#optimization #machine_learning #information_theory
