# 최소최대 하한

# 개요

**최소최대 하한(minimax lower bound)** 은 어떤 추정량을 쓰더라도 가장 나쁜 경우의 오차가 그 값 아래로 내려가지 않는다는 하한이다. 정규분포에서 표본 $n$ 개로 평균을 추정하면 표본평균의 평균 절대오차가 $0.8/\sqrt n$ 정도인데, 더 영리한 추정량이 이것을 $1/n$ 으로 줄일 수 있는지는 표본평균만 보아서는 알 수 없다.

최소최대 하한은 추정 문제를 서로 가까운 두 개 이상의 분포를 구별하는 검정 문제로 바꾸고, 분포 사이의 거리로 그 검정의 오류를 아래에서 누른다.

# 직관

분산이 $1$ 인 [정규분포](normal-distribution.md)에서 평균 $\theta$ 를 표본 $n$ 개로 추정한다. 평균이 $0$ 인 분포와 $2\delta$ 인 분포를 생각하자. 어떤 추정량 $\hat\theta$ 가 두 경우 모두에서 $\theta$ 에 $\delta$ 보다 가깝다면, $\hat\theta$ 가 $\delta$ 보다 작은지 큰지를 보고 두 분포를 틀림없이 가려낼 수 있다.

두 분포가 가까우면 표본 $n$ 개로는 틀림없이 가려낼 수 없다. 표본 $n$ 개의 분포 사이의 [KL divergence](kl-divergence.md)는 $n(2\delta)^2/2=2n\delta^2$ 이고, $\delta=1/(4\sqrt n)$ 이면 $1/8$ 이다. Pinsker 부등식으로 [전변동거리](total-variation-distance.md)는 $\sqrt{1/16}=1/4$ 이하다.

전변동거리가 $1/4$ 이하인 두 분포를 가르는 [가설검정](hypothesis-testing.md)은 두 오류의 합이 $3/4$ 이상이다. 그래서 둘 가운데 적어도 한 분포에서 $\hat\theta$ 가 $\delta$ 이상 벗어날 확률이 $3/8$ 이상이고, 그 분포에서 평균 절대오차는 $3\delta/8=3/(32\sqrt n)$ 이상이다. 어떤 추정량도 $1/\sqrt n$ 의 차수를 넘어서지 못한다.

# 정의

## 최소최대 위험

모수 집합 $\Theta$ 의 각 $\theta$ 에 표본의 분포 $P_\theta$ 가 있고, $d$ 는 $\Theta$ 위의 거리다. 추정량 $\hat\theta$ 는 표본의 가측함수다. 다음 값을 **최소최대 위험(minimax risk)** 이라 한다.

$$
R^\ast=\inf_{\hat\theta}\thinspace\sup_{\theta\in\Theta}\mathbb E_\theta\thinspace d(\hat\theta,\theta)
$$

하한은 모든 추정량, 상한은 모든 모수에 걸친다. $R^\ast$ 보다 작은 값을 하나 찾는 것이 최소최대 하한이고, 어떤 추정량의 최악의 위험이 그 하한의 상수배 이하이면 그 추정량이 최소최대 차수를 달성한다고 한다. 직관 절에서는 $d(a,b)=\vert a-b\vert$ 이고 표본평균이 차수 $1/\sqrt n$ 을 달성한다.

## 추정에서 검정으로

$\theta_1,\dots,\theta_M\in\Theta$ 가 서로 $d(\theta_i,\theta_j)\ge 2\delta$ 이면, 추정량 $\hat\theta$ 에서 가장 가까운 $\theta_j$ 의 번호 $\psi$ 를 고르는 검정이 생긴다. $\psi\ne j$ 이면 $d(\hat\theta,\theta_j)\ge\delta$ 이므로 다음이 성립한다.

$$
R^\ast\ge\delta\thinspace\inf_\psi\max_j P\_{\theta_j}(\psi\ne j)
$$

하한은 $\lbrace 1,\dots,M\rbrace$ 에 값을 갖는 모든 검정에 걸친다. 아래 세 방법은 오른쪽의 검정 오류를 서로 다른 방식으로 아래에서 누른다.

# 성질

## Le Cam 의 두 점 방법

$M=2$ 이면 두 오류의 평균의 최솟값이 $(1-d\_{\mathrm{TV}}(P\_{\theta_1},P\_{\theta_2}))/2$ 이므로 다음이 나온다[^1].

$$
R^\ast\ge\frac{\delta}{2}\bigl(1-d\_{\mathrm{TV}}(P\_{\theta_1},P\_{\theta_2})\bigr)
$$

직관 절의 계산이 이 경우다. 표본이 독립이면 전변동거리 대신 곱에서 더해지는 KL divergence 나 [Hellinger 거리](hellinger-distance.md)로 계산하고 Pinsker 부등식 등으로 옮긴다.

## Fano 방법

$M\ge 3$ 이고 모든 $i,j$ 에서 $\mathrm{KL}(P\_{\theta_i}\Vert P\_{\theta_j})\le\beta$ 이면 다음이 성립한다[^2].

$$
R^\ast\ge\delta\Bigl(1-\frac{\beta+\log 2}{\log M}\Bigr)
$$

증명의 요지. 번호 $J$ 를 고르게 뽑고 표본 $X$ 를 $P\_{\theta_J}$ 에서 뽑으면, [채널 부호화](channel-coding.md)의 Fano 부등식으로 $P(\psi(X)\ne J)\ge 1-(I(J;X)+\log 2)/\log M$ 이다. 상호정보량 $I(J;X)$ 는 쌍마다의 KL divergence 의 평균 이하이므로 $\beta$ 이하다.

두 점 방법은 분포 둘만 쓰므로 차원에 따라 커지는 하한을 주지 못한다. Fano 방법은 서로 떨어진 점을 $M=e^{ck}$ 개 고를 수 있는 $k$ 차원 문제에서 $\log M$ 이 차원만큼 커지는 것을 쓴다.

## Assouad 방법

$\lbrace -1,1\rbrace^k$ 의 각 $v$ 에 모수 $\theta_v$ 를 두고, 손실이 좌표마다 나뉘어 어떤 추정량에서든 $d(\hat\theta,\theta_v)\ge\delta\sum_j\mathbf 1\lbrack\hat v_j\ne v_j\rbrack$ 를 만족하는 $\hat v$ 가 있다고 하자. 한 좌표만 다른 $v,w$ 에서 $d\_{\mathrm{TV}}(P\_{\theta_v},P\_{\theta_w})\le\alpha$ 이면 다음이 성립한다[^3].

$$
R^\ast\ge\frac{k\delta}{2}(1-\alpha)
$$

증명의 요지. $v$ 를 고르게 뽑으면 위험은 좌표마다의 오류 확률의 합 이상이고, 좌표 $j$ 의 오류는 $j$ 번째만 다른 두 분포를 가르는 두 점 검정의 오류다.

$k$ 차원 정규분포 $N(\theta,I)$ 의 평균을 표본 $n$ 개로 추정하고 손실을 제곱오차 $\Vert\hat\theta-\theta\Vert^2$ 로 두자. $\theta_v=\delta v$ 로 잡으면 부호가 틀린 좌표마다 $\delta^2$ 이상을 잃으므로 위 정리의 $\delta$ 자리에 $\delta^2$ 이 들어간다. $\delta=1/(2\sqrt n)$ 이면 한 좌표만 다른 두 분포의 KL divergence 가 $1/2$, 전변동거리가 $1/2$ 이하이고, 하한 $k/(16n)$ 이 나온다. 표본평균의 위험 $k/n$ 과 차수가 같다.

# 활용

- 비모수 추정. 밀도함수나 회귀함수의 매끄러움이 $s$ 일 때 최적 수렴 속도 $n^{-2s/(2s+1)}$ 의 하한을 Assouad 방법이나 Fano 방법으로 증명한다[^4].
- 고차원 통계. 희소한 회귀계수, 낮은 계수의 행렬, 공분산 행렬의 추정에서 [압축 센싱](compressed-sensing.md)과 같은 방법의 오차가 최소최대 차수를 달성하는지를 Fano 방법으로 판정한다.
- 확률적 최적화와 학습 이론. 함숫값이나 기울기의 잡음 섞인 관측만으로 볼록함수를 최소화할 때 필요한 관측 수의 하한을 두 점 방법과 Fano 방법으로 얻는다.

[^1]: L. Le Cam, "Convergence of estimates under dimensionality restrictions", Annals of Statistics 1 (1973), 38–53.
[^2]: B. Yu, "Assouad, Fano, and Le Cam", in *Festschrift for Lucien Le Cam*, Springer (1997), 423–435.
[^3]: P. Assouad, "Deux remarques sur l'estimation", Comptes Rendus de l'Académie des Sciences, Série I 296 (1983), 1021–1024.
[^4]: A. B. Tsybakov, *Introduction to Nonparametric Estimation*, Springer (2009), 2 장.

# 연관 문서

## 선수지식

- [전변동거리](total-variation-distance.md)
- [가설검정](hypothesis-testing.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #information_theory #probability
