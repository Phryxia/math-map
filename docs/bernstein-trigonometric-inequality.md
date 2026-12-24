# 삼각다항식의 Bernstein 부등식

# 개요

**삼각다항식의 Bernstein 부등식(Bernstein's inequality for trigonometric polynomials)** 은 차수가 $n$ 이하인 삼각다항식의 도함수가 함수 자신의 최댓값의 $n$ 배를 넘지 못한다는 부등식이다[^1]. 주파수가 $n$ 이하인 신호만 담는 장치가 있다고 하자. 신호의 크기가 $1$ 을 넘지 않는다는 것만 알 때 신호가 얼마나 가파르게 변할 수 있는지 물으면, 이 부등식이 기울기는 $n$ 을 넘지 않는다고 답한다. 근사 이론에서는 이 부등식으로 근사 오차가 빨리 줄어드는 함수가 매끄럽다는 것을 보인다.

# 직관

$T(x)=\sin nx$ 는 크기가 $1$ 이하이고 도함수 $n\cos nx$ 의 크기는 $x=0$ 에서 $n$ 이다. 한 주기 $2\pi$ 안에서 $\sin nx$ 는 $-1$ 과 $1$ 사이를 $n$ 번 오르내리므로, 오르는 구간 하나의 길이는 $\pi/n$ 이고 그동안 값이 $2$ 만큼 바뀐다. 평균 기울기가 $2n/\pi$ 이니 가장 가파른 곳의 기울기가 $n$ 정도인 것은 자연스럽다.

$T(x)=\sin x+\sin 2x$ 처럼 주파수를 섞으면 어떨까. 섞은 함수는 오르내림이 더 불규칙해지지만, 주파수가 $2$ 이하인 성분만으로는 $\sin 2x$ 보다 빨리 오르내리는 모양을 만들 수 없다. 부등식은 이 직관을 정확히 한다. 최댓값 $M$ 인 차수 $n$ 의 삼각다항식은 어디서도 기울기가 $nM$ 을 넘지 않는다.

# 정의

실수 $a_0,a_k,b_k$ 로 적은 함수

$$
T(x)=a_0+\sum_{k=1}^n\bigl(a_k\cos kx+b_k\sin kx\bigr)
$$

를 차수 $n$ 이하의 **삼각다항식(trigonometric polynomial)** 이라 한다. 복소 계수 $c_k$ 로 $T(x)=\sum_{\lvert k\rvert\le n}c_ke^{ikx}$ 라 써도 같은 함수족이다. $T$ 는 주기 $2\pi$ 이고 도함수 $T'$ 도 차수 $n$ 이하의 삼각다항식이다. $\Vert T\Vert$ 는 실수 전체에서 $\lvert T(x)\rvert$ 의 상한이다.

$T(x)=3\cos 2x-\sin x+1$ 은 차수 $2$ 의 삼각다항식이고, $\cos^2x=\frac12+\frac12\cos 2x$ 도 차수 $2$ 다.

# 성질

## 부등식

차수 $n$ 이하의 삼각다항식 $T$ 에 대해 다음이 성립하고, 상수 $n$ 은 더 줄일 수 없다[^1].

$$
\Vert T'\Vert\le n\Vert T\Vert
$$

$T(x)=e^{inx}$ 나 $\sin nx$ 에서 등호가 된다.

## Riesz 보간 공식으로 한 증명

점 $x_r=(2r-1)\pi/(2n)$, $r=1,\dots,2n$ 을 잡는다. 차수 $n$ 이하의 삼각다항식 $T$ 에 대해 다음 항등식이 성립한다. 이런 꼴의 항등식에서 계수의 절댓값 합이 $n$ 이라는 것이 증명의 핵심이다[^1].

$$
T'(x)=\frac1{4n}\sum_{r=1}^{2n}\frac{(-1)^{r+1}}{\sin^2(x_r/2)}T(x+x_r)
$$

$x=0$ 에서 $T=\cos kx$ 를 넣으면 양변이 $0$ 이다. $x_{2n+1-r}=2\pi-x_r$ 이라 $\cos kx_r$ 과 $\sin^2(x_r/2)$ 는 $r$ 과 $2n+1-r$ 에서 같고 부호 $(-1)^{r+1}$ 만 반대여서 합이 지워진다. $T=\sin nx$ 를 넣으면 $\sin nx_r=(-1)^{r+1}$ 이므로 우변은 $\frac1{4n}\sum_r 1/\sin^2(x_r/2)$ 이다. $n=1$ 이면 $x_1=\pi/2$, $x_2=3\pi/2$ 이고 $\sin^2(x_r/2)=1/2$ 이라 합이 $4$, 우변이 $1$ 로 $T'(0)=1$ 과 맞는다. 일반적으로 다음이 성립하고, 우변은 $n=T'(0)$ 이다.

$$
\sum_{r=1}^{2n}\frac1{\sin^2(x_r/2)}=4n^2
$$

부등식은 항등식에서 바로 나온다. 계수의 절댓값 합이 $4n^2/(4n)=n$ 이므로 다음이 된다.

$$
\lvert T'(x)\rvert\le\frac1{4n}\sum_{r=1}^{2n}\frac{\lvert T(x+x_r)\rvert}{\sin^2(x_r/2)}\le n\Vert T\Vert
$$

## 대수 다항식으로 옮긴 판본

$p$ 를 차수 $n$ 이하의 대수 다항식이라 하고 $\lbrack -1,1\rbrack$ 에서의 최댓값을 $\Vert p\Vert$ 라 하자. $T(\theta)=p(\cos\theta)$ 는 $\cos^k\theta$ 를 배각 공식으로 펼치면 차수 $n$ 이하의 삼각다항식이고 $\Vert T\Vert=\Vert p\Vert$ 다. $T'(\theta)=-p'(\cos\theta)\sin\theta$ 이므로 $x=\cos\theta$ 로 쓰면 다음이 나온다.

$$
\lvert p'(x)\rvert\sqrt{1-x^2}\le n\Vert p\Vert,\qquad -1\lt x\lt 1
$$

구간 안쪽에서는 기울기가 $n\Vert p\Vert/\sqrt{1-x^2}$ 로 막히고, 끝점 $x=\pm 1$ 로 가면 이 상한이 무한대가 된다. 끝점 근처에서 기울기를 막는 것은 [Markov 형제 부등식](markov-brothers-inequality.md)의 $n^2$ 이다. $x=0$ 에서는 상한이 $n\Vert p\Vert$ 여서, Chebyshev 다항식 $T_n$ 의 가운데 기울기가 $n$ 이하인 것과 맞는다.

# 활용

- 근사 오차에서 매끄러움으로. 주기 연속함수 $f$ 를 차수 $n$ 이하 삼각다항식으로 근사한 가장 작은 오차를 $E_n(f)$ 라 하자. 차수 $2^k$ 의 최선 근사 $P_k$ 를 잡으면 $P_{k+1}-P_k$ 는 차수 $2^{k+1}$ 이하이고 크기가 $2E_{2^k}(f)$ 이하다. 이 부등식으로 그 도함수는 $2^{k+1}\cdot 2E_{2^k}(f)$ 이하다. $E_{2^k}(f)$ 가 $2^{-k\alpha}$ 꼴로 줄면 이 도함수의 크기를 $k$ 에 걸쳐 더해 $f$ 의 매끄러움을 따질 수 있다. 이것은 [Jackson 근사 정리](jackson-approximation-theorem.md) 문서의 Bernstein 역정리가 말하는 방향, 곧 근사가 빠르면 함수가 매끄럽다는 쪽이다.
- 표본화와 대역 제한 신호. 주파수가 $n$ 이하인 신호는 기울기가 $n\Vert T\Vert$ 이하라 간격 $h$ 로 표본을 뜨면 어느 점이든 가장 가까운 표본까지 거리가 $h/2$ 이하이고, 그 사이에서 값이 $nh\Vert T\Vert/2$ 넘게 바뀌지 않는다. 표본 크기의 최댓값을 $S$ 라 하면 $\Vert T\Vert\le S+nh\Vert T\Vert/2$ 이므로, $nh\lt 2$ 일 때 $\Vert T\Vert\le S/(1-nh/2)$ 이 나온다. 표본만 보고 신호 전체의 최댓값을 어림할 수 있다.
- 점들에서 본 상한. 증명의 항등식은 $T'(x)$ 를 $T$ 의 $2n$ 개 값으로 적으므로, 최댓값 대신 그 점들에서의 값만 알아도 $\lvert T'(x)\rvert$ 를 막을 수 있다[^1].

[^1]: H. Queffélec, R. Zarouf, "On Bernstein's inequality for polynomials", arXiv:1903.10801.

# 연관 문서

## 선수지식

- [Fourier 급수](fourier-series.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #functional_analysis #signal_processing #theorem
