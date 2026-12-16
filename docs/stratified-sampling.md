# 층화 표집

# 개요

**층화 표집(stratified sampling)** 은 모집단을 미리 몇 무리로 나누고 무리마다 따로 표본을 뽑는 표본조사 방법이다. 가난한 동네와 부유한 동네가 섞인 마을에서 가구 두 곳만 골라 마을 전체 소득을 어림하면, 두 곳이 모두 가난한 동네에서 나올 때와 모두 부유한 동네에서 나올 때 추정값이 크게 갈린다. 동네마다 한 곳씩 뽑으면 어느 동네도 빠지지 않으므로 추정값이 참값 근처에 모인다.

# 직관

마을에 가구가 여섯 있다. 동네 A 의 네 가구 소득은 $1$, $2$, $3$, $2$ 이고 동네 B 의 두 가구 소득은 $10$, $12$ 다. 마을 전체 소득은 $30$ 이다. 가구 두 곳만 조사할 수 있다.

여섯 가구에서 두 곳을 아무렇게나 뽑아 두 소득의 평균에 $6$ 을 곱하면 뽑는 방법 $15$ 가지 모두에서 추정값의 평균은 $30$ 이다. 그러나 두 곳이 모두 동네 A 에서 나오면 추정값은 $9$ 에서 $15$ 사이이고, 둘 다 동네 B 에서 나오면 $66$ 이다. 추정값이 $30$ 에서 떨어진 거리를 제곱해 평균 내면 $268.8$ 이다.

추정값이 크게 갈린 것은 두 곳이 같은 동네에서 나올 수 있어서다. 그래서 동네 A 에서 한 곳, 동네 B 에서 한 곳을 따로 뽑는다. 동네 A 의 한 가구는 네 가구를 대신하고 동네 B 의 한 가구는 두 가구를 대신하므로, 뽑힌 소득을 각각 $4$ 배, $2$ 배 해 더한다.

이렇게 하면 추정값은 가장 작을 때 $4\cdot 1+2\cdot 10=24$, 가장 클 때 $4\cdot 3+2\cdot 12=36$ 이고 평균은 여전히 $30$ 이다. 거리 제곱의 평균은 $12$ 로 줄어든다. 남은 흔들림은 동네 안에서 가구끼리 다른 만큼뿐이다. 이렇게 나눈 무리를 층이라 한다.

# 정의

## 층과 층화 단순무작위표집

유한 모집단 $U=\lbrace 1,\dots,N\rbrace$ 의 개체 $k$ 마다 값 $y_k$ 가 있고, 모든 $y_k$ 를 더한 합계 $t$ 를 추정한다. $U$ 를 겹치지 않는 부분집합 $U_1,\dots,U_H$ 로 나눈 것을 **층(stratum)** 이라 하고, $U_h$ 의 크기를 $N_h$ 라 한다. 각 층 $U_h$ 에서 크기 $n_h$ 인 부분집합을 모두 같은 확률로, 층끼리 독립으로 뽑는 설계를 **층화 단순무작위표집(stratified simple random sampling)** 이라 한다. 전체 표본 크기 $n$ 은 $n_h$ 를 모든 층에 대해 더한 값이다.

직관 절은 $H=2$, $N_1=4$, $N_2=2$, $n_1=n_2=1$ 인 경우다.

## 층화 추정량

층 $h$ 의 표본 평균을 $\bar y_h$ 라 할 때 다음 값을 **층화 추정량(stratified estimator)** 이라 한다. 합은 $h=1$ 부터 $H$ 까지 더한다.

$$
\hat t_{\mathrm{st}}=\sum N_h\bar y_h
$$

층 $h$ 의 개체가 뽑힐 확률은 $\pi_k=n_h/N_h$ 이므로, $N_h\bar y_h$ 는 층 $h$ 의 표본 $S_h$ 에 든 개체마다 $y_k/\pi_k$ 를 더한 값이다. 곧 층화 추정량은 이 설계의 [Horvitz–Thompson 추정량](horvitz-thompson-estimator.md)이다. 직관 절에서 동네 A 의 둘째 가구와 동네 B 의 첫째 가구가 뽑히면 $\hat t_{\mathrm{st}}=4\cdot 2+2\cdot 10=28$ 이다.

## 배분

전체 표본 크기 $n$ 을 층에 나누는 방법을 **배분(allocation)** 이라 한다. 층의 크기에 비례해 $n_h=nN_h/N$ 로 나누는 것을 **비례 배분(proportional allocation)** 이라 한다. 층 $h$ 의 모집단 분산은 다음 식으로 둔다. 합은 층 $h$ 의 모든 개체 $k$ 에 걸친다.

$$
S_h^2=\frac{1}{N_h-1}\sum(y_k-\bar Y_h)^2
$$

여기서 $\bar Y_h$ 는 층 $h$ 의 모집단 평균이다. $n_h$ 를 $N_hS_h$ 에 비례하게 나누는 것을 **Neyman 배분(Neyman allocation)** 이라 하고, 그 값은 다음 식이다. 분모의 합은 모든 층 $j$ 에 걸친다.

$$
n_h=n\frac{N_hS_h}{\sum N_jS_j}
$$

직관 절에서 $S_1^2=2/3$, $S_2^2=2$ 이므로 $N_1S_1\approx 3.27$, $N_2S_2\approx 2.83$ 이다. $n=2$ 이면 Neyman 배분은 $n_1\approx 1.07$, $n_2\approx 0.93$ 이고 정수로 반올림하면 동네마다 한 곳이다.

# 성질

## 불편성과 분산

층화 추정량은 Horvitz–Thompson 추정량이므로 불편이다. 크기 $N$ 인 모집단에서 $n$ 개를 단순무작위로 뽑으면 $\pi_k=n/N$, $\pi_{kl}=n(n-1)/(N(N-1))$ 이고, 이것을 Sen–Yates–Grundy 꼴의 분산 식에 넣으면 $N\bar y$ 의 분산으로 다음 식이 나온다.

$$
\mathrm{Var}(N\bar y)=N^2\Bigl(1-\frac nN\Bigr)\frac{S^2}{n}
$$

층끼리 독립이므로 층마다 이 분산을 구해 더하면 층화 추정량의 분산인 다음 식이 된다. 합은 $h=1$ 부터 $H$ 까지 더한다.

$$
\mathrm{Var}(\hat t_{\mathrm{st}})=\sum N_h^2\Bigl(1-\frac{n_h}{N_h}\Bigr)\frac{S_h^2}{n_h}
$$

이 식에는 층 안의 분산 $S_h^2$ 만 있고 층 평균끼리의 차이는 없다. 직관 절에서 첫째 항은 $16\cdot(3/4)\cdot(2/3)=8$, 둘째 항은 $4\cdot(1/2)\cdot 2=4$ 이고 합은 $12$ 다. 층을 나누지 않은 경우는 모집단 분산 $S^2=22.4$ 를 첫 식에 넣은 $36\cdot(2/3)\cdot 11.2=268.8$ 이다.

## 비례 배분과 단순무작위표집의 비교

모집단 제곱합은 [분산분석](analysis-of-variance.md)과 같은 방법으로 층 안과 층 사이로 나뉘어 다음 식이 된다. 두 합은 모든 층 $h$ 에 걸친다.

$$
(N-1)S^2=\sum(N_h-1)S_h^2+\sum N_h(\bar Y_h-\bar Y)^2
$$

$N_h$ 가 커서 $N_h-1$ 을 $N_h$ 로 바꿀 수 있으면, 비례 배분의 분산은 단순무작위표집의 분산보다 다음 값만큼 작다. 합은 모든 층 $h$ 에 걸친다.

$$
N^2\Bigl(1-\frac nN\Bigr)\frac1n\sum\frac{N_h}{N}(\bar Y_h-\bar Y)^2
$$

이 값은 음이 아니고, 층 평균이 서로 많이 다를수록 크다. 층 평균이 모두 같으면 층화로 얻는 것이 없다.

## Neyman 배분의 최적성

$n_h$ 의 합이 $n$ 이라는 조건 아래에서 $\mathrm{Var}(\hat t_{\mathrm{st}})$ 를 가장 작게 하는 배분은 Neyman 배분이다[^1]. 분산 식은 $N_h^2S_h^2/n_h$ 를 모든 층에 대해 더한 값에서, $n_h$ 와 관계없는 $N_hS_h^2$ 의 합을 뺀 것이다. 그러므로 앞의 합을 가장 작게 하면 된다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)에서 다음 부등식이 나온다. 합은 모든 층 $h$ 에 걸친다.

$$
\begin{gathered}
\Bigl(\sum N_hS_h\Bigr)^2=\Bigl(\sum\frac{N_hS_h}{\sqrt{n_h}}\sqrt{n_h}\Bigr)^2\cr
\le\Bigl(\sum\frac{N_h^2S_h^2}{n_h}\Bigr)n
\end{gathered}
$$

등호는 $N_hS_h/\sqrt{n_h}$ 가 $\sqrt{n_h}$ 에 비례할 때, 곧 $n_h$ 가 $N_hS_h$ 에 비례할 때 성립한다. 그때의 분산을 $V_{\mathrm{Neyman}}$ 이라 하면 다음 값이다.

$$
V_{\mathrm{Neyman}}=\frac1n\Bigl(\sum N_hS_h\Bigr)^2-\sum N_hS_h^2
$$

층 $h$ 에서 한 개체를 조사하는 비용이 $c_h$ 이고 총비용이 정해져 있으면, 같은 논법으로 $n_h$ 를 $N_hS_h/\sqrt{c_h}$ 에 비례하게 나누는 것이 최적이다.

## 분산의 추정

$S_h^2$ 대신 층 $h$ 의 표본분산 $s_h^2$ 를 분산 식에 넣으면 분산의 불편추정량을 얻는다. 그러려면 모든 층에서 $n_h\ge 2$ 여야 한다. 직관 절처럼 층마다 한 곳만 뽑으면 층 안의 흩어짐을 표본에서 볼 수 없어 분산을 추정할 수 없다.

# 활용

- 전국 표본조사. 가계 조사와 노동력 조사는 지역과 도시·농촌 구분으로 층을 나누어 어느 지역도 표본에서 빠지지 않게 한다. 층마다 Horvitz–Thompson 추정량을 따로 내므로 지역별 추정값도 함께 나온다.
- 사후층화(post-stratification). 표본을 뽑은 뒤 성별이나 연령대처럼 모집단 비율을 아는 변수로 층을 나누고, 층별 표본 평균에 모집단 비율을 곱해 더한다.
- Monte Carlo 적분의 분산 줄이기. 적분 구간을 같은 길이의 조각으로 나누고 조각마다 점을 뽑으면 조각 사이의 함숫값 차이가 분산에서 빠진다. [중요도 표집](importance-sampling.md)과 함께 쓰는 분산 줄이기 방법이다.
- 층화 교차검증. [교차검증](cross-validation.md)에서 데이터를 나눌 때 부류마다 같은 비율로 나누어, 드문 부류가 어느 조각에서 빠지는 일을 막는다.
- 층화 무작위 배정. 임상시험에서 병원이나 병기로 층을 나누고 층 안에서 치료군과 대조군을 배정해, 위험률이 다른 환자가 한쪽 군에 몰리지 않게 한다.

[^1]: J. Neyman, "On the two different aspects of the representative method: the method of stratified sampling and the method of purposive selection", *Journal of the Royal Statistical Society* 97 (1934), 558–625.

# 연관 문서

## 선수지식

- [Horvitz–Thompson 추정량](horvitz-thompson-estimator.md)

## 더 알아보기

- [집락 표집](cluster-sampling.md)
- [이중 표집](double-sampling.md)

#statistics #probability
