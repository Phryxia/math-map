# 국소 점근 정규성

# 개요

**국소 점근 정규성(local asymptotic normality, LAN)** 은 표본이 많을 때 참 모수 근처의 모형이 정규분포 하나를 관측하는 모형과 거의 같아진다는 성질이다. 정규분포 $N(\theta,1)$ 의 평균을 표본 $n$ 개로 추정할 때, 표본평균보다 $\theta=0$ 에서 오차가 훨씬 작은 추정량을 만들 수 있다. 그 추정량은 $0$ 바로 옆의 $\theta$ 에서 표본평균보다 오차가 크다.

국소 점근 정규성은 모수를 $\theta+h/\sqrt n$ 으로 놓고 그 근처 전체에서 추정량을 비교한다. 그러면 어느 추정량도 [Fisher 정보](fisher-information.md)의 역수보다 작은 분산을 낼 수 없다는 것을 증명할 수 있다.

# 직관

$X_1,\dots,X_n$ 이 독립이고 $N(\theta,1)$ 을 따른다. 표본평균 $\bar X$ 를 쓰되 $\vert\bar X\vert\lt n^{-1/4}$ 이면 $0$ 을 내는 추정량 $T_n$ 을 Hodges 추정량이라 한다. $\theta=0$ 이면 $\bar X$ 의 표준편차가 $n^{-1/2}$ 이므로 $\vert\bar X\vert\lt n^{-1/4}$ 일 확률이 $1$ 로 가고, $T_n=0$ 이 정답이어서 $nE(T_n-\theta)^2\to 0$ 이다. 표본평균의 $nE(\bar X-\theta)^2=1$ 보다 작다.

$\theta_n=h/\sqrt n$ 이면 $\vert\theta_n\vert$ 이 $n^{-1/4}$ 보다 훨씬 작아 여전히 $T_n=0$ 일 확률이 $1$ 로 간다. 그때 $nE(T_n-\theta_n)^2\to h^2$ 이고, $h=3$ 이면 $9$ 로 표본평균의 $1$ 보다 크다. 한 점에서 얻은 이득을 거리 $1/\sqrt n$ 정도 떨어진 점에서 잃는다.

그래서 추정량은 한 점이 아니라 $\theta+h/\sqrt n$ 꼴의 근처 전체에서 비교해야 한다. 정규 모형에서 두 모수의 로그 가능도비는 다음 식이다.

$$
\log\prod\frac{p_{\theta+h/\sqrt n}(X_i)}{p_\theta(X_i)}=h\sqrt n(\bar X-\theta)-\frac{h^2}{2}
$$

곱은 $i=1$ 부터 $n$ 까지 걸친다. $Z=\sqrt n(\bar X-\theta)$ 는 $N(h,1)$ 을 따르므로, 근처의 모수 $h$ 를 배우는 문제는 $N(h,1)$ 에서 관측값 하나를 보고 $h$ 를 맞히는 문제와 같다. 국소 점근 정규성은 매끄러운 모형이 모두 극한에서 이 꼴이 된다는 성질이다.

# 정의

## 국소 모수와 가능도비

$\Theta\subseteq\mathbb R^k$ 의 열린 집합에서 밀도 $p_\theta$ 의 모형이 있고, $P_\theta^n$ 은 독립 표본 $n$ 개의 분포다. 고정한 $\theta$ 에서 $h\in\mathbb R^k$ 를 **국소 모수(local parameter)** 라 하고 $\theta+h/\sqrt n$ 을 본다.

어떤 확률벡터 $\Delta_{n,\theta}$ 와 양의 정부호 행렬 $I_\theta$ 가 있어 모든 $h$ 에서 다음 등식이 성립한다고 하자.

$$
\log\frac{dP_{\theta+h/\sqrt n}^n}{dP_\theta^n}=h^{\mathsf T}\Delta_{n,\theta}-\frac12h^{\mathsf T}I_\theta h+o_{P_\theta}(1)
$$

또 $P_\theta$ 아래에서 $\Delta_{n,\theta}$ 가 $N(0,I_\theta)$ 로 분포수렴한다고 하자. 두 조건이 성립하면 모형을 $\theta$ 에서 **국소 점근 정규(locally asymptotically normal)** 라 한다. 직관 절의 정규 모형은 $\Delta_{n,\theta}=\sqrt n(\bar X-\theta)$, $I_\theta=1$ 이고 나머지 항이 $0$ 이다.

## 정칙 추정량

추정량 $T_n$ 이 모든 $h$ 에서 $P_{\theta+h/\sqrt n}^n$ 아래 $\sqrt n(T_n-\theta-h/\sqrt n)$ 의 분포가 $h$ 와 무관한 같은 분포 $L_\theta$ 로 수렴하면 $T_n$ 을 $\theta$ 에서 **정칙(regular)** 이라 한다. 표본평균은 정칙이고, Hodges 추정량은 $\theta=0$ 에서 극한분포가 $h$ 에 따라 $-h$ 에 몰린 분포여서 정칙이 아니다.

# 성질

## 이차 평균 미분가능성

$\sqrt{p_\theta}$ 가 $L^2$ 의 뜻에서 $\theta$ 에 대해 미분가능하면, 곧 점수함수 $\dot\ell_\theta$ 가 있어 $h\to 0$ 일 때 다음 등식이 성립하면 모형은 $\theta$ 에서 국소 점근 정규다[^1][^3].

$$
\int\Bigl(\sqrt{p_{\theta+h}}-\sqrt{p_\theta}-\frac12h^{\mathsf T}\dot\ell_\theta\sqrt{p_\theta}\Bigr)^2d\mu=o(\Vert h\Vert^2)
$$

이때 $\Delta_{n,\theta}$ 는 $\dot\ell_\theta(X_i)$ 를 모두 더해 $\sqrt n$ 으로 나눈 값이고 $I_\theta$ 는 Fisher 정보다. 지수족과 흔히 쓰는 매끄러운 모형이 이 조건을 만족한다.

## Le Cam 의 셋째 보조정리

$P_\theta$ 아래에서 통계량 $T_n$ 과 가능도비의 로그가 함께 정규분포로 수렴하고 둘의 극한 공분산이 $\tau$ 이면, $P_{\theta+h/\sqrt n}^n$ 아래에서 $T_n$ 의 극한은 평균만 $\tau$ 만큼 옮긴 정규분포다[^3]. 국소 점근 정규 모형에서 $\Delta_{n,\theta}$ 와 로그 가능도비의 공분산은 $I_\theta h$ 이므로, $P_{\theta+h/\sqrt n}^n$ 아래에서 $\Delta_{n,\theta}$ 는 $N(I_\theta h,I_\theta)$ 로 수렴한다.

## Hájek 합성곱 정리

정리(Hájek)[^2]. 국소 점근 정규 모형에서 $\theta$ 에서 정칙인 추정량의 극한분포 $L_\theta$ 는 $N(0,I_\theta^{-1})$ 과 어떤 분포 $M_\theta$ 의 합성곱이다.

정칙 추정량의 극한은 $N(0,I_\theta^{-1})$ 을 따르는 값에 그와 독립인 잡음을 더한 것이므로, 공분산이 $I_\theta^{-1}$ 이상이다. 직관 절의 극한 모형에서 $Z=h+\varepsilon$ 을 보고 $h$ 를 추정하는 정칙 방법은 $Z$ 에 잡음을 더하는 것 이상을 할 수 없다.

## 국소 점근 최소최대 정리

정리(Hájek, Le Cam)[^3]. 국소 점근 정규 모형에서 모든 추정량 $T_n$ 과, 원점에 대해 대칭이고 등위집합이 볼록인 손실 $\ell$ 에 대해 다음 부등식이 성립한다. 여기서 $Z$ 는 $N(0,I_\theta^{-1})$ 을 따른다.

$$
\sup_F\thinspace\liminf_{n\to\infty}\thinspace\max_{h\in F}\mathbb E_{\theta+h/\sqrt n}\thinspace\ell\bigl(\sqrt n(T_n-\theta-h/\sqrt n)\bigr)\ge\mathbb E\thinspace\ell(Z)
$$

바깥 상한은 $\mathbb R^k$ 의 유한 부분집합 $F$ 전체에 걸친다. 이 정리는 정칙성을 가정하지 않으므로 Hodges 추정량에도 적용되고, 그 추정량이 근처에서 잃는 위험을 하한으로 나타낸다.

## 최대가능도 추정량의 효율성

정칙 조건에서 [최대가능도 추정](maximum-likelihood.md)은 $\sqrt n(\hat\theta_n-\theta)=I_\theta^{-1}\Delta_{n,\theta}+o_P(1)$ 을 만족한다. 셋째 보조정리로 이것은 정칙이고 극한분포가 $N(0,I_\theta^{-1})$ 이어서, 합성곱 정리의 $M_\theta$ 가 한 점에 몰린 경우다. 두 정리의 하한을 달성하는 추정량을 점근적으로 효율적이라 한다.

# 활용

- 검정의 국소 검정력. $\theta+h/\sqrt n$ 꼴의 대립가설에서 검정통계량의 극한분포를 셋째 보조정리로 구한다. 단측 검정 $\sqrt n\bar X\gt z_\alpha$ 의 검정력은 $\Phi(h\sqrt{I_\theta}-z_\alpha)$ 로 수렴한다. [가능도비 검정](likelihood-ratio-test.md)의 국소 대립가설 아래 극한이 비중심 카이제곱 분포라는 것도 같은 계산에서 나온다.
- 준모수 모형. 관심 모수 외에 무한차원의 장애 모수가 있는 모형에서, 장애 모수를 따라 움직이는 1차원 부분모형마다 국소 점근 정규성을 적용해 가장 작은 Fisher 정보를 찾으면 효율 한계가 나온다.
- 최소최대 하한. [최소최대 하한](minimax-lower-bounds.md)의 두 점 방법을 $\theta$ 와 $\theta+h/\sqrt n$ 에 적용한 것을 모든 $h$ 에서 정밀하게 한 것이 국소 점근 최소최대 정리다.

[^1]: L. Le Cam, "Locally asymptotically normal families of distributions", University of California Publications in Statistics 3 (1960), 37–98.
[^2]: J. Hájek, "A characterization of limiting distributions of regular estimates", Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 14 (1970), 323–330.
[^3]: A. W. van der Vaart, *Asymptotic Statistics*, Cambridge University Press (1998), 6 장, 7 장, 8 장.

# 연관 문서

## 선수지식

- [Fisher 정보](fisher-information.md)
- [최대가능도 추정](maximum-likelihood.md)
- [Le Cam 인접성](contiguity.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
