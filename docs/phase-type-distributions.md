# 위상형 분포

# 개요

**위상형 분포(phase-type distribution)** 는 유한 개의 상태를 오가는 [연속시간 Markov 연쇄](continuous-time-markov-chains.md)가 끝 상태에 닿을 때까지 걸린 시간의 분포다. 고장 난 기계를 고치는 시간을 재 보면 곧바로 끝나는 일은 드물고 $30$ 분 근처에서 가장 자주 끝난다. 그런데 [지수분포](exponential-distribution.md)의 밀도는 $0$ 에서 가장 크므로 이 자료에 맞지 않는다.

위상형 분포는 수리를 지수분포를 따르는 단계 여러 개로 쪼개 이런 대기시간을 적고, 그 분포를 [행렬 지수](matrix-exponential.md) 하나로 계산한다.

# 직관

수리는 진단과 교체의 두 단계로 이루어지고, 각 단계는 평균 $1/2$ 시간의 지수분포를 따른다고 놓는다. 단계마다 남은 시간이 지난 시간과 무관하므로, 지금 어느 단계에 있는지만 알면 앞으로의 진행이 정해진다. 수리 전체의 시간 $T$ 는 두 단계 시간의 합이다.

$T\gt t$ 이려면 시간 $t$ 까지 진단이 끝나지 않았거나, 진단은 끝났고 교체가 끝나지 않았어야 한다. 평균 $1/2$ 의 지수분포는 빈도가 $2$ 이므로, 단계가 끝나는 사건은 빈도 $2$ 의 Poisson 과정처럼 일어난다. 그래서 $\lbrack 0,t\rbrack$ 에 단계가 $0$ 번 끝날 확률 $e^{-2t}$ 와 $1$ 번 끝날 확률 $2te^{-2t}$ 를 더하면 다음이 나온다.

$$
\Pr(T\gt t)=(1+2t)e^{-2t}
$$

밀도는 이것을 미분해 부호를 바꾼 것이다.

$$
\begin{aligned}
-\frac{d}{dt}\Bigl((1+2t)e^{-2t}\Bigr)&=-2e^{-2t}+2(1+2t)e^{-2t}\cr
&=4te^{-2t}
\end{aligned}
$$

밀도는 $t=0$ 에서 $0$ 이고, 미분 $4(1-2t)e^{-2t}$ 가 $0$ 이 되는 $t=1/2$ 에서 가장 크다. 두 단계는 독립이고 각각 평균 $1/2$, 분산 $1/4$ 이므로 $T$ 의 평균은 $1$ 시간, 분산은 $1/2$ 이다. 평균이 같은 지수분포의 분산 $1$ 보다 작다.

단계의 수를 늘리거나, 진단 결과에 따라 다른 교체 단계로 갈라지게 하면 모양이 다른 대기시간을 만들 수 있다. 어느 경우든 과정은 상태 몇 개 위의 연속시간 Markov 연쇄이고, 수리가 끝난 것은 더 움직이지 않는 끝 상태에 닿은 것이다.

# 정의

## 위상형 분포

상태 $\lbrace 1,\dots,m,m+1\rbrace$ 위의 연속시간 Markov 연쇄의 전이율 행렬이 다음 블록 꼴이라 하자. 상태 $m+1$ 은 떠나지 않는 **흡수 상태(absorbing state)** 이고 나머지 $m$ 개를 **위상(phase)** 이라 한다.

$$
\begin{pmatrix}S&s\cr 0&0\end{pmatrix},\qquad s=-S\mathbf 1
$$

$\mathbf 1$ 은 모든 성분이 $1$ 인 열벡터다. 전이율 행렬의 각 행의 합은 $0$ 이므로 위상 $i$ 에서 흡수 상태로 가는 빈도 $s_i$ 는 $S$ 의 $i$ 번째 행의 합에 부호를 바꾼 것이고, 이것이 $s=-S\mathbf 1$ 이다.

연쇄가 확률벡터 $\alpha$ 에 따라 위상 가운데 하나에서 출발할 때, 흡수 상태에 닿는 시각 $T$ 의 분포를 **위상형 분포** $\mathrm{PH}(\alpha,S)$ 라 한다[^1]. $S$ 는 모든 위상에서 결국 흡수되도록 고른다. 이 조건은 $S$ 가 가역이라는 것과 같다.

직관 절의 수리는 위상 두 개(진단, 교체)이고 다음 $\alpha$, $S$, $s$ 를 갖는다.

$$
\alpha=(1,\thinspace 0),\qquad S=\begin{pmatrix}-2&2\cr 0&-2\end{pmatrix},\qquad s=\begin{pmatrix}0\cr 2\end{pmatrix}
$$

## Erlang 분포와 초지수 분포

같은 빈도 $\lambda$ 의 위상 $k$ 개를 차례로 거치는 위상형 분포를 **Erlang 분포(Erlang distribution)** 라 한다. 비율 $\lambda$ 인 지수분포 $k$ 개의 독립 합이므로 형상 모수가 정수 $k$ 인 [감마분포](gamma-distribution.md)와 같다. 직관 절의 수리는 $k=2$, $\lambda=2$ 인 Erlang 분포다.

확률 $p_i$ 로 위상 $i$ 하나를 골라 그 위상에서 바로 흡수되는 위상형 분포를 **초지수 분포(hyperexponential distribution)** 라 한다. 출발 위상을 고른 뒤에는 그 위상의 지수분포 시간만 기다리므로 지수분포의 혼합이다. 확률 $0.9$ 로 평균 $0.1$, 확률 $0.1$ 로 평균 $10$ 인 지수분포를 섞으면 평균은 $0.9\cdot0.1+0.1\cdot10=1.09$ 이고, 대부분은 빨리 끝나지만 가끔 아주 오래 걸리는 대기시간이 된다.

# 성질

## 분포함수와 적률

정리. $T\sim\mathrm{PH}(\alpha,S)$ 이면 다음이 성립한다[^1].

$$
\begin{aligned}
\Pr(T\gt t)&=\alpha e^{tS}\mathbf 1\cr
f(t)&=\alpha e^{tS}s\cr
E\lbrack T^k\rbrack&=k!\thinspace\alpha(-S)^{-k}\mathbf 1
\end{aligned}
$$

증명의 요지. 시각 $t$ 에 연쇄가 위상 $j$ 에 있을 확률을 $p_j(t)$ 라 하고 행벡터 $p(t)$ 로 모은다. 흡수 상태에서는 위상으로 돌아오지 않으므로, 위상끼리의 흐름만 보는 Kolmogorov 전진 방정식은 $p'(t)=p(t)S$ 이고 $p(0)=\alpha$ 다. 그래서 $p(t)=\alpha e^{tS}$ 이고, 흡수되지 않았을 확률은 그 성분의 합 $\alpha e^{tS}\mathbf 1$ 이다.

밀도는 이것을 미분해 부호를 바꾼 것이다. $-S\mathbf 1=s$ 이므로 다음이 된다.

$$
-\frac{d}{dt}\alpha e^{tS}\mathbf 1=-\alpha e^{tS}S\mathbf 1=\alpha e^{tS}s
$$

이것은 위상 $j$ 에 있을 확률에 그 위상의 흡수 빈도 $s_j$ 를 곱해 더한 것이다. 적률은 음이 아닌 변수의 $E\lbrack T^k\rbrack=\int_0^\infty kt^{k-1}\Pr(T\gt t)\thinspace dt$ 에 위 식을 넣어 얻는다.

$$
\begin{aligned}
E\lbrack T^k\rbrack&=k\thinspace\alpha\Bigl(\int_0^\infty t^{k-1}e^{tS}\thinspace dt\Bigr)\mathbf 1\cr
&=k\cdot(k-1)!\thinspace\alpha(-S)^{-k}\mathbf 1
\end{aligned}
$$

가운데 적분은 스칼라의 $\int_0^\infty t^{k-1}e^{-\lambda t}dt=(k-1)!\thinspace\lambda^{-k}$ 에서 $\lambda$ 를 $-S$ 로 바꾼 것이다. $S$ 의 고윳값의 실수부가 모두 음수라서 적분이 수렴한다.

직관 절의 수리에서 $S=-2I+N$ 이고 $N$ 은 오른쪽 위 성분만 $2$ 인 행렬이다. $N^2=0$ 이고 $I$ 와 $N$ 은 교환하므로 지수가 두 인수로 나뉜다.

$$
\begin{aligned}
e^{tS}&=e^{-2t}e^{tN}=e^{-2t}(I+tN)\cr
&=e^{-2t}\begin{pmatrix}1&2t\cr 0&1\end{pmatrix}
\end{aligned}
$$

여기서 $\alpha e^{tS}\mathbf 1=(1+2t)e^{-2t}$ 와 $\alpha e^{tS}s=4te^{-2t}$ 가 나와 직관 절의 계산과 맞는다. 적률은 다음 역행렬에서 나온다.

$$
(-S)^{-1}=\begin{pmatrix}1/2&1/2\cr 0&1/2\end{pmatrix},\qquad(-S)^{-2}=\begin{pmatrix}1/4&1/2\cr 0&1/4\end{pmatrix}
$$

첫 행의 합이 각각 $1$ 과 $3/4$ 이므로 평균은 $1$, $E\lbrack T^2\rbrack=2\cdot3/4=3/2$ 이다. 분산은 $3/2-1=1/2$ 로 직관 절과 같다.

## 닫힘 성질

위상형 분포를 따르는 독립 확률변수 둘의 합, 최솟값, 최댓값은 위상형 분포를 따르고, 두 위상형 분포의 혼합도 위상형 분포다[^1]. 합은 첫 연쇄가 흡수될 때 둘째 연쇄의 출발 위상으로 넘어가게 위상을 이어 붙인 것이다. $\mathrm{PH}(\alpha,S)$ 와 $\mathrm{PH}(\beta,R)$ 의 합은 다음 위상형 분포다. 첫 연쇄가 흡수될 빈도 $s$ 가 이제 둘째 연쇄의 출발 분포 $\beta$ 로 나뉘어 들어간다.

$$
\mathrm{PH}\left((\alpha,\thinspace 0),\thinspace\begin{pmatrix}S&s\beta\cr 0&R\end{pmatrix}\right)
$$

최솟값과 최댓값은 두 연쇄를 동시에 돌리는 곱 상태공간 위의 연쇄로 얻는다. 최솟값은 두 연쇄가 모두 위상에 있는 상태만 두고 어느 쪽이든 흡수되면 끝내는 것이고, 최댓값은 한쪽이 먼저 흡수된 뒤 남은 쪽만 도는 상태를 더한 것이다. 혼합은 출발 분포를 두 연쇄의 위상에 확률을 나누어 주는 것으로 얻는다.

## 조밀성

정리. $\lbrack 0,\infty)$ 위의 모든 확률분포는 위상형 분포의 열로 [약수렴](weak-convergence.md)의 뜻에서 근사된다[^1]. Erlang 분포의 혼합만으로도 충분하다.

증명의 요지. 위상 $k$ 개, 빈도 $k/x$ 인 Erlang 분포는 평균이 $k\cdot x/k=x$ 이고 분산이 $k\cdot(x/k)^2=x^2/k$ 다. $k$ 를 키우면 분산이 $0$ 으로 가므로 이 분포는 점 $x$ 에 모인다. 유한 개의 점질량의 혼합이 모든 분포를 약수렴의 뜻에서 근사하므로, 각 점질량을 이런 Erlang 분포로 바꾼 혼합도 그렇다.

## 변동계수의 하한

정리. 위상이 $m$ 개인 위상형 분포의 변동계수(coefficient of variation), 곧 표준편차를 평균으로 나눈 값은 $1/\sqrt m$ 이상이고, 등호는 Erlang 분포에서만 성립한다[^2]. 위상 $m$ 개, 빈도 $\lambda$ 인 Erlang 분포는 평균이 $m/\lambda$, 표준편차가 $\sqrt m/\lambda$ 이므로 변동계수가 정확히 $1/\sqrt m$ 이다. 직관 절의 수리는 $m=2$ 이고 변동계수가 $\sqrt{1/2}/1=1/\sqrt 2$ 이므로 하한에 닿는다. 위상 수가 적으면 아무리 단계를 짜도 대기시간을 이보다 고르게 만들 수 없다는 뜻이다.

# 활용

- [대기행렬](queues.md). 서비스 시간이나 도착 간격이 위상형 분포이면 손님 수와 위상을 함께 상태로 둔 연쇄가 [Markov 연쇄](markov-chains.md)가 되고, 정상분포가 행렬 기하 꼴로 풀린다. 이 방법을 행렬 해석적 방법(matrix-analytic method)이라 한다[^3].
- 신뢰성 분석. 부품의 수명을 열화 단계의 연쇄로 두면 고장까지의 시간이 위상형 분포다.
- 파산 확률. [Cramér–Lundberg 모형](cramer-lundberg-model.md)에서 청구액이 위상형 분포이면 파산 확률이 행렬 지수 꼴로 닫힌 식을 갖는다[^1].

[^1]: S. Asmussen, *Applied Probability and Queues*, 2nd ed., Springer (2003), Chapter III.4(위상형 분포의 정의, 분포함수와 적률, 닫힘 성질, 조밀성)와 Chapter VIII(파산 확률).
[^2]: D. Aldous, L. Shepp, "The least variable phase type distribution is Erlang", *Stochastic Models* 3 (1987), 467–473.
[^3]: M. F. Neuts, *Matrix-Geometric Solutions in Stochastic Models*, Johns Hopkins University Press (1981).

# 연관 문서

## 선수지식

- [연속시간 Markov 연쇄](continuous-time-markov-chains.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #linear_algebra
