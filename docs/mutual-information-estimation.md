# 상호정보량 추정

# 개요

**상호정보량 추정(mutual information estimation)** 은 두 변수가 서로에 대해 얼마나 정보를 주는지를 표본만 보고 재는 문제다. 사람들의 키와 몸무게 표본 천 쌍이 있을 때, 두 값의 분포를 모르는 채로 한쪽을 알면 다른 쪽의 불확실성이 몇 비트 줄어드는지 알고 싶다. 상호정보량 추정은 분포를 먼저 추정하는 대신 짝지은 표본과 섞은 표본을 구별하는 함수를 학습하고, 그 함수의 점수에서 상호정보량의 하한을 계산한다.

# 직관

두 측정값이 서로 얼마나 알려 주는지 재려고 한다. 상관계수는 직선 관계만 보므로 $Y=X^2$ 에서 $X$ 가 대칭분포이면 $0$ 이 된다. 상호정보량은 이런 의존도 잡지만 계산에 밀도 $p(x,y)$ 가 들어가고, 손에 있는 것은 표본 쌍 $(x_i,y_i)$ 뿐이다.

밀도를 칸으로 추정해 본다. 두 변수가 각각 $d$ 차원이고 축마다 $10$ 칸으로 자르면 칸이 $10^{2d}$ 개다. 표본이 $10^4$ 개일 때 $d=2$ 에서 칸이 $10^4$ 개이므로 칸마다 표본 하나가 돌아가고, 빈 칸의 확률을 $0$ 으로 두면 그 칸의 기여가 사라진다. $d$ 를 하나 올릴 때마다 칸이 $100$ 배가 되어 추정값이 표본의 흔들림을 따라간다.

상호정보량의 식에는 밀도가 따로 들어가지 않고 비 $p(x,y)/p(x)p(y)$ 만 들어간다. 그래서 두 밀도를 각각 추정하는 대신 비를 하나의 함수로 보고 그 함수를 직접 맞춘다.

비를 맞추는 기준은 [KL divergence](kl-divergence.md)(Kullback–Leibler divergence)의 변분 표현이다. 함수 $T$ 를 하나 놓고 결합표본으로 낸 평균과 섞은 표본으로 낸 지수 평균을 견주면, 그 차이가 $T$ 가 비 $p(x,y)/(p(x)p(y))$ 의 로그일 때 가장 커지고 그 최댓값이 $I(X;Y)$ 다. 결합표본은 쌍 $(x_i,y_i)$ 를 그대로 쓰고 섞은 표본은 $y$ 를 뒤섞어 만든다.

# 정의

## Donsker–Varadhan 추정량

함수족 $\mathcal T$ 와 표본 $n$ 쌍에 대한 **Donsker–Varadhan 추정량(Donsker–Varadhan estimator)** 은 두 합을 모두 $i=1$ 부터 $n$ 까지 더한 다음 값이다.

$$
\hat I_{\mathrm{DV}}=\sup_{T\in\mathcal T}\thinspace\frac1n\sum T(x_i,y_i)-\log\frac1n\sum e^{T(x_i,y_{\pi(i)})}
$$

$\pi$ 는 첨자의 뒤섞기다. 공정한 동전 $X$ 와 $Y=X$ 의 표본 네 쌍 $(0,0),(0,0),(1,1),(1,1)$ 을 뒤섞어 $(0,0),(0,1),(1,0),(1,1)$ 을 얻은 경우를 본다. $x=y$ 에서 $T=\log 2$ 이고 $x\ne y$ 에서 $e^{T}=0$ 인 함수를 쓰면 첫 항은 $\log 2$, 네 쌍 가운데 두 쌍만 $e^{T}=2$ 이므로 둘째 항은 $\log 1=0$ 이고, 따라서 추정값은 참값 $I(X;Y)=\log 2$ 와 같다.

$\mathcal T$ 를 매개변수 $\theta$ 의 신경망으로 두고 경사상승법으로 푸는 것이 **MINE(mutual information neural estimation)** 이다[^1].

## InfoNCE 하한

쌍 $(x_1,y_1)$ 과 같은 $y_1$ 에 대한 가짜 짝 $x_2,\dots,x_K$ 를 모아 점수 $f$ 로 참 짝을 고르는 문제를 만든다. 분모의 합을 $k=1$ 부터 $K$ 까지 더하면 다음 부등식이 성립한다.

$$
I(X;Y)\ge\mathbb E\negthinspace\left\lbrack\log\frac{e^{f(x_1,y_1)}}{\frac1K\sum e^{f(x_k,y_1)}}\right\rbrack
$$

우변을 **InfoNCE(noise-contrastive estimation) 하한** 이라 한다[^2]. 위의 동전에서 $K=2$ 이고 $f$ 가 $x=y$ 에서 $\log 2$, $x\ne y$ 에서 $e^{f}=0$ 이면, 가짜 짝 $x_2$ 가 $y_1$ 과 같을 확률 $1/2$ 에서 괄호 안이 $1$ 이고 다를 때 $2$ 다. 우변은 $(1/2)\log 2$ 로 참값 $\log 2$ 보다 작다.

# 성질

## Donsker–Varadhan 표현

가측 함수 $T$ 전체에서 상한을 잡으면 다음 등식이 성립하고, $T$ 가 비 $p(x,y)/(p(x)p(y))$ 의 로그일 때 상한을 달성한다.

$$
I(X;Y)=\mathrm{KL}(p_{XY}\Vert p_X p_Y)=\sup_{T}\thinspace\mathbb E_{p_{XY}}\lbrack T\rbrack-\log\mathbb E_{p_X p_Y}\lbrack e^{T}\rbrack
$$

함수족을 신경망으로 좁히면 우변은 하한이 된다. 두 기댓값을 표본평균으로 바꾸면 Donsker–Varadhan 추정량이 나온다.

## InfoNCE 하한의 최적 점수와 한계

InfoNCE 하한의 최적 점수는 비의 로그에 $y$ 만의 함수를 더한 것이다[^2]. InfoNCE 하한은 $\log K$ 를 넘지 못한다. 분류 문제의 정답률이 $1$ 일 때 우변이 $\log K$ 이기 때문이다. 그래서 $I(X;Y)$ 가 $\log K$ 보다 크면 가짜 짝의 개수를 늘리지 않는 한 추정값이 $\log K$ 근처에서 멈춘다.

## 표본 수의 하한

어떤 추정량도 [신뢰구간](confidence-intervals.md)의 폭을 $\mathcal O(1)$ 로 두려면 표본이 $\exp(I(X;Y))$ 쯤 필요하다[^3].

증명은 분포 두 개를 만드는 데서 시작한다. 상호정보량이 크게 다르고 표본 $n$ 개로는 구별할 수 없는 쌍을 만들면, 두 분포에서 같은 값을 내놓아야 하므로 어느 한쪽에서 틀린다. 그래서 $I$ 가 큰 영역에서는 추정값의 신뢰구간이 넓고, 보고된 값의 크기 비교만 쓰는 것이 안전하다.

## 편향과 분산

$\hat I_{\mathrm{DV}}$ 의 둘째 항은 지수의 평균에 로그를 씌운 것이라 표본 하나가 전체를 끌 수 있다. $T$ 의 값이 커지면 분산이 지수로 늘고, 경사의 분산도 같이 늘어 학습이 불안정하다. $T$ 의 출력에 상한을 두거나 둘째 항의 로그를 선형으로 바꾼 하한을 쓰면 분산이 줄고 편향이 생긴다.

# 활용

- 대조 학습에서 손실 함수가 InfoNCE 하한의 음수다. 같은 원본에서 만든 두 관측을 참 짝으로 두고 다른 원본의 관측을 가짜 짝으로 쓴다.
- [정보 병목](information-bottleneck.md)의 두 항을 표본으로 계산할 때 쓴다. $I(X;T)$ 는 위에서 잡는 하한이 아니라 상한이 필요하므로 KL 항으로 바꾸고, $I(T;Y)$ 에 이 하한을 쓴다.
- 독립성 검정에서 검정통계량으로 쓴다. 뒤섞은 표본으로 영분포를 만들고 추정값의 위치를 본다.
- 특징 선택에서 후보 변수와 목표 사이의 추정값을 비교한다. 추정량의 편향이 변수의 차원에 따라 달라지므로 차원이 다른 후보를 값으로 직접 견주지 않는다.

[^1]: M. I. Belghazi et al., "Mutual information neural estimation", *Proc. ICML 2018*, 531–540 쪽.
[^2]: A. van den Oord, Y. Li, O. Vinyals, "Representation learning with contrastive predictive coding", arXiv:1807.03748, 2018.
[^3]: D. McAllester, K. Stratos, "Formal limitations on the measurement of mutual information", *Proc. AISTATS 2020*, 875–884 쪽.

# 연관 문서

## 선수지식

- [KL divergence](kl-divergence.md)

## 더 알아보기

아직 연결한 문서가 없다.

#information_theory #statistics #machine_learning
