# Le Cam 인접성

# 개요

**Le Cam 인접성(contiguity)** 은 두 확률측도의 열이 표본이 커져도 서로를 확실히 가려내지 못하는 관계다. 평균이 $0$ 인 정규분포와 평균이 $1/\sqrt n$ 만큼 옮겨진 정규분포에서 각각 $n$ 개를 뽑으면, 어느 쪽에서 뽑았는지 맞히는 검정의 성공 확률은 $n$ 이 커져도 $1$ 로 가지 않는다. 인접성은 이런 관계를 사건의 확률로 정의하고, 한쪽 측도 아래에서 $0$ 으로 가는 확률이 다른 쪽 아래에서도 $0$ 으로 가는지를 가능도비의 극한분포 하나로 판정한다.

# 직관

$P_n$ 은 $N(0,1)$ 에서 서로 독립으로 $n$ 개를 뽑는 분포이고, $Q_n$ 은 $N(h/\sqrt n,1)$ 에서 $n$ 개를 뽑는 분포다. 표본 평균 $\bar X$ 로 둘을 가르려 하면, $P_n$ 아래에서 $\sqrt n\bar X$ 는 $N(0,1)$ 이고 $Q_n$ 아래에서는 $N(h,1)$ 이다. 두 분포가 $n$ 에 관계없이 같은 거리만큼 떨어져 있으므로, 어떤 문턱으로 갈라도 두 종류의 오류 확률이 함께 $0$ 으로 가지 않는다.

$P_n$ 아래에서 확률이 $0$ 으로 가는 사건, 예를 들어 $\lbrace\sqrt n\bar X\gt c_n\rbrace$ 에서 $c_n\to\infty$ 인 사건은 $Q_n$ 아래에서도 확률이 $0$ 으로 간다. $Q_n$ 아래의 확률은 $1-\Phi(c_n-h)$ 이고, 이 값도 $0$ 으로 간다.

옮기는 양이 $1/\sqrt n$ 이 아니라 고정된 $h$ 이면 사정이 다르다. 사건 $\lbrace\bar X\gt h/2\rbrace$ 의 확률은 $P_n$ 아래에서 $0$ 으로, $Q_n$ 아래에서 $1$ 로 간다. 이 경우 두 열은 인접하지 않는다.

# 정의

## 인접성

각 $n$ 에서 $P_n$, $Q_n$ 은 같은 가측공간 $(\Omega_n,\mathcal A_n)$ 위의 확률측도다. 사건열 $A_n\in\mathcal A_n$ 이 $P_n(A_n)\to 0$ 이면 언제나 $Q_n(A_n)\to 0$ 일 때, $Q_n$ 이 $P_n$ 에 **인접하다(contiguous)** 고 하고 $Q_n\triangleleft P_n$ 으로 쓴다. 두 방향이 모두 성립하면 **서로 인접하다(mutually contiguous)** 고 한다.

인접성은 절대연속성의 점근판이다. $n$ 이 하나뿐이면 $Q\triangleleft P$ 는 $P(A)=0$ 이 $Q(A)=0$ 을 함의한다는 절대연속성과 같다. 직관 절의 $1/\sqrt n$ 이동은 서로 인접하고, 고정된 이동은 인접하지 않는다.

## 가능도비

$dQ_n/dP_n$ 은 $Q_n$ 의 $P_n$ 에 대한 [Radon–Nikodym 정리](radon-nikodym.md)의 도함수이고, $Q_n$ 이 $P_n$ 에 절대연속이 아니면 절대연속인 부분의 도함수로 둔다. 직관 절에서는 다음 등식이 성립한다.

$$
\log\frac{dQ_n}{dP_n}=h\sqrt n\bar X-\frac{h^2}2
$$

$P_n$ 아래에서 이 값은 정확히 $N(-h^2/2,h^2)$ 를 따른다.

# 성질

## Le Cam 의 첫째 보조정리

다음 넷은 동치다[^1].

- $Q_n\triangleleft P_n$ 이다.
- $P_n$ 아래에서 $dQ_n/dP_n$ 이 어떤 부분열을 따라 $V$ 로 [약수렴](weak-convergence.md)하면 $\mathbb E\lbrack V\rbrack=1$ 이다.
- $Q_n$ 아래에서 $dP_n/dQ_n$ 이 어떤 부분열을 따라 $U$ 로 약수렴하면 $P(U\gt 0)=1$ 이다.
- 통계량 $T_n$ 이 $P_n$ 아래에서 $0$ 으로 확률수렴하면 $Q_n$ 아래에서도 $0$ 으로 확률수렴한다.

둘째 조건은 가능도비의 질량이 극한에서 새어 나가지 않는다는 뜻이다. 고정된 이동에서는 $P_n$ 아래의 가능도비가 $0$ 으로 수렴해 $\mathbb E\lbrack V\rbrack=0$ 이다.

## 로그 정규 극한

$P_n$ 아래에서 $\log(dQ_n/dP_n)$ 이 $N(\mu,\sigma^2)$ 로 약수렴하면, $Q_n\triangleleft P_n$ 인 것과 $\mu=-\sigma^2/2$ 인 것이 동치다[^1]. $V=e^{N(\mu,\sigma^2)}$ 의 평균이 $e^{\mu+\sigma^2/2}$ 이므로 첫째 보조정리의 둘째 조건에서 나온다. 이때 두 열은 서로 인접하다.

직관 절은 $\mu=-h^2/2$, $\sigma^2=h^2$ 이므로 이 조건을 만족한다. [국소 점근 정규성](local-asymptotic-normality.md)을 갖는 모형에서는 $\theta$ 와 $\theta+h/\sqrt n$ 의 가능도비가 같은 꼴로 수렴하므로, $P^n_\theta$ 와 $P^n_{\theta+h/\sqrt n}$ 이 언제나 서로 인접하다.

## 극한분포의 이전

$Q_n\triangleleft P_n$ 이면 $P_n$ 아래에서 성립하는 확률수렴과 근사식이 $Q_n$ 아래에서도 성립한다. $P_n$ 아래에서 $(T_n,\log dQ_n/dP_n)$ 이 함께 수렴하면 $Q_n$ 아래의 $T_n$ 의 극한분포가 결합 극한분포로 정해지고, 이 계산이 Le Cam 의 셋째 보조정리다.

# 활용

- 국소 대립가설 아래의 검정력. 귀무가설에서 정한 검정의 극한 행동을 $\theta+h/\sqrt n$ 의 대립가설로 옮겨, 검정력의 극한을 $h$ 의 함수로 계산한다. 두 검정의 Pitman 효율이 이 극한으로 정해진다.
- 효율의 하한. 국소 점근 정규 모형의 Hájek 합성곱 정리와 국소 점근 최소최대 정리는 인접한 모형들 사이에서 추정량의 분포를 옮기는 논법으로 증명한다.
- 근사식의 이전. 귀무가설 아래에서 보인 $o_P(1)$ 오차가 인접한 대립가설 아래에서도 $o_P(1)$ 이므로, 대립가설 아래의 근사를 다시 증명하지 않는다.

[^1]: A. W. van der Vaart, *Asymptotic Statistics*, Cambridge University Press (1998), 6장.

# 연관 문서

## 선수지식

- [Radon–Nikodym 정리](radon-nikodym.md)

## 더 알아보기

- [국소 점근 정규성](local-asymptotic-normality.md)

#statistics #probability #measure_theory
