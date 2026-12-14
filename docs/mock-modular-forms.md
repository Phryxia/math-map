# Mock 모듈러 형식

# 개요

**Mock 모듈러 형식(mock modular form)** 은 [모듈러 형식](modular-forms.md)처럼 대칭 변환에 거의 맞추어 변하지만 작은 보정을 더해야 정확히 맞는 $q$ 급수다. Ramanujan 이 1920 년에 다음 급수를 적었다.

$$
\begin{aligned}
f(q)&=\sum_{n\ge0}\frac{q^{n^2}}{(1+q)^2\cdots(1+q^n)^2}\cr
&=1+q-2q^2+3q^3-3q^4+\cdots
\end{aligned}
$$

이 급수는 $q$ 가 단위원에 다가갈 때 모듈러 형식과 같은 꼴로 커지지만, 어떤 모듈러 형식과도 유한한 차이로 일치하지 않는다. 이런 급수를 모듈러 형식의 도구로 다룰 수 있는지가 문제였다. Zwegers 는 2002 년에 이 급수에 다른 모듈러 형식에서 만든 비정칙 항을 더하면 변환법칙이 정확히 맞음을 보였고, 그 결과 mock 모듈러 형식은 조화 [Maass 형식](maass-forms.md)의 정칙 부분으로 다루어진다.

# 직관

Ramanujan 은 1920 년 Hardy 에게 보낸 마지막 편지에서 함수 열일곱 개를 적고 mock theta 함수(mock theta function)라 불렀다. 개요의 $f(q)$ 가 그 가운데 하나다. 편지의 주장은 이 함수가 $q$ 가 단위원 위의 점으로 갈 때 모듈러 형식과 같은 종류의 점근 전개를 가지면서도 어떤 모듈러 형식과도 유한한 차이로 일치하지 않는다는 것이었다. 정의도 증명도 없었다.

무게 $k$, 레벨 $N$ 의 정칙 모듈러 형식 공간은 유한차원이고 차원 공식이 명시적이다. Ramanujan 의 $f(q)$ 는 그 공간의 어느 원소와도 유한한 차이로 일치하지 않으므로, 정칙성과 모듈러성을 함께 요구하는 한 이론 안에 들어올 자리가 없다. 둘 중 하나를 놓아야 한다.

정칙성을 놓는다. 정칙 함수는 무게 $k$ 쌍곡 Laplace 작용소 $\Delta_k$ 의 핵에 있으므로, 핵에 있는 실해석 함수까지 허용하면 공간이 넓어지고 변환법칙은 그대로 남는다. 넓힌 만큼은 작용소 $\xi_k$ 로 잰다.

$\xi_k$ 가 정칙 함수를 $0$ 으로 보내므로, 보정한 함수에 $\xi_k$ 를 쓰면 정칙에서 벗어난 부분만 남고 그 값은 무게 $2-k$ 의 모듈러 형식이다. 2002 년 Zwegers 는 $f(q)$ 에 실해석 보정항을 더하면 변환법칙이 정확히 맞는 함수가 됨을 보였다.

# 정의

## 쌍곡 Laplace 작용소

$\tau=x+iy\in\mathbb H$ 에 대해 다음을 무게 $k$ 쌍곡 Laplace 작용소(weight k hyperbolic Laplacian)라 한다.

$$
\Delta_k=-y^2\left(\partial_x^2+\partial_y^2\right)+iky\left(\partial_x+i\partial_y\right)
$$

정칙 함수는 $\Delta_k$ 의 핵에 있고, 핵에는 정칙이 아닌 실해석 함수도 있다. $y^{1-k}$ 가 그 예이고, $k=3/2$ 이면 $y^{-1/2}$ 다.

## ξ 작용소

다음을 **ξ 작용소(xi operator)** 라 한다. Bruinier–Funke 가 도입해 Bruinier–Funke 작용소라고도 부른다.

$$
\xi_k=2iy^k\overline{\frac{\partial}{\partial\bar\tau}}
$$

$\xi_k$ 는 무게 $k$ 의 변환법칙을 무게 $2-k$ 의 변환법칙으로 보내고 정칙 함수를 $0$ 으로 보낸다. $y$ 를 $\bar\tau$ 로 미분하면 $i/2$ 이므로 $\xi_k(y^{1-k})=1-k$ 이고, $k=3/2$ 이면 $\xi_{3/2}(y^{-1/2})$ 는 $-1/2$ 다.

## 조화 Maass 형식

$\mathrm{SL_2}(\mathbb Z)$ 의 유한지수 부분군 $\Gamma$ 와 반정수 $k$ 를 잡는다. 실해석 함수 $\widehat h:\mathbb H\to\mathbb C$ 가 다음 셋을 만족하면 무게 $k$ 의 **조화 Maass 형식(harmonic Maass form)** 이다.

1. 모든 $\gamma\in\Gamma$ 에 대해 무게 $k$ 변환법칙을 만족한다(반정수 무게면 theta 곱수를 포함한다).
2. $\Delta_k\widehat h=0$ 이다.
3. 모든 첨점에서 많아야 선형 지수 증가를 한다.

비정칙 부분이 첨점에서 줄어드는 조화 Maass 형식은 Fourier 전개가 두 조각으로 갈린다. 정칙 부분은 지수가 아래로 유계인 $q$ 급수다.

$$
h(\tau)=\sum_{n\gg-\infty}c^+(n)q^n
$$

비정칙 부분은 불완전 감마 함수 $\Gamma(s,x)$ 를 계수에 곱한 급수다.

$$
\sum_{n\lt 0}c^-(n)\thinspace\Gamma(1-k,4\pi\vert n\vert y)\thinspace q^{n}
$$

여기에 상수항 $c^-(0)y^{1-k}$ 가 더 붙을 수 있다. 정칙 부분 $h$ 를 **mock 모듈러 형식** 이라 하고, $g=\xi_k\widehat h$ 를 그 **shadow** 라 한다. $g$ 는 무게 $2-k$ 의 모듈러 형식이고, 비정칙 부분의 계수 $c^-$ 가 $g$ 의 계수를 켤레한 것으로 결정된다.

## 비정칙 Eichler 적분

무게 $2-k$ 첨점형식 $g$ 의 **비정칙 Eichler 적분(non-holomorphic Eichler integral)** 은 다음이다. 앞의 상수는 문헌마다 정규화가 다르다.

$$
g^\ast(\tau)=\left(\frac{i}{2\pi}\right)^{k-1}\int_{-\bar\tau}^{i\infty}\frac{\overline{g(-\bar z)}}{(z+\tau)^{k}}\thinspace dz
$$

정칙 Eichler 적분은 하한을 $\tau$ 로 두고 주기 다항식만큼 모듈러성이 깨진다. 하한을 켤레로 바꾸면 그 깨짐이 사라지고 대신 정칙성이 깨진다. $\widehat h=h+g^\ast$ 가 조화 Maass 형식이 되는 보정항이 이것이다.

$g$ 의 $q$ 전개 계수를 $b_n$ 이라 하고 대입하면 보정항이 불완전 감마 함수의 급수가 된다. 무게 $1/2$ mock 에 대응하는 무게 $3/2$ shadow 에서는 상수배를 빼고 다음 꼴이다.

$$
g^\ast(\tau)=\sum_{n\gt 0}\overline{b_n}\thinspace n^{-1/2}\thinspace\Gamma\negthinspace\left(-\tfrac12,4\pi n y\right)q^{-n}
$$

$\Gamma(-1/2,\cdot)$ 안에 $y$ 가 있어 $\bar\tau$ 의존성이 생긴다. 계수에 $q^{-n}$ 이 붙으므로 보정항은 정칙 부분과 반대 방향으로 자라고, 둘이 합쳐져야 첨점에서의 증가가 통제된다.

## Zagier 의 무게 3/2 Eisenstein 급수

판별식 $-n$ 의 [이진 이차형식](binary-quadratic-forms.md)의 류를 자기동형군의 크기로 가중해 센 수를 Hurwitz 류수(Hurwitz class number) $H(n)$ 이라 한다. $H(3)=1/3$, $H(4)=1/2$ 이다. $H(n)$ 을 계수로 하는 급수를 다음처럼 둔다.

$$
\mathcal H(\tau)=-\tfrac1{12}+\sum_{n\gt 0}H(n)q^n
$$

이 급수는 무게 $3/2$ mock 모듈러 형식이다. shadow 는 무게 $1/2$ [theta 급수](theta-series.md) $\theta$ 의 상수배이고, $\theta$ 는 모든 정수 $n$ 에 대해 $q^{n^2}$ 을 더한 급수다. 완성은 다음이고 $\Gamma_0(4)$ 위에서 무게 $3/2$ 로 모듈러다.

$$
\begin{aligned}
\widehat{\mathcal H}(\tau)&=\mathcal H(\tau)+\frac{1}{8\pi\sqrt y}\cr
&\quad+\frac{1}{4\sqrt\pi}\sum_{n\ge1}n\thinspace\Gamma\negthinspace\left(-\tfrac12,4\pi n^2y\right)q^{-n^2}
\end{aligned}
$$

여기에 $\xi_{3/2}$ 를 쓰면 shadow 가 $-\theta/(16\pi)$ 로 나온다. 상수항 $1/(8\pi\sqrt y)$ 는 $\theta$ 의 상수항이 남긴 것이고 $\xi_{3/2}$ 로 $-1/(16\pi)$ 가 된다. $n$ 번째 항은 $-q^{n^2}/(8\pi)$ 를 주어 $\theta$ 에서 $\pm n$ 두 항을 합친 계수 $2$ 와 맞는다. Zagier 가 1975 년에 이 예를 내놓았고, $\widehat{\mathcal H}$ 는 무게 $3/2$ 의 [Eisenstein 급수](eisenstein-series.md)다.

# 성질

## Appell–Lerch 합의 완성

$u,v\in\mathbb C$, $q=e^{2\pi i\tau}$, $x=e^{2\pi i u}$, $y=e^{2\pi i v}$ 에 대해 다음을 Appell–Lerch 합(Appell–Lerch sum)이라 한다. $\vartheta$ 는 Jacobi theta 함수다.

$$
\mu(u,v;\tau)=\frac{x^{1/2}}{\vartheta(v;\tau)}\sum_{n\in\mathbb Z}\frac{(-1)^n q^{n(n+1)/2}y^n}{1-q^n x}
$$

$\mu$ 는 $u\leftrightarrow v$ 에 대칭이고 준주기 관계를 만족하지만 모듈러 변환에서 어긋난다. Zwegers 는 실해석 함수 $R$ 을 만들어 다음 함수가 무게 $1/2$ [Jacobi 형식](jacobi-forms.md)의 변환법칙을 만족함을 보였다.

$$
\widehat\mu(u,v;\tau)=\mu(u,v;\tau)+\tfrac{i}{2}R(u-v;\tau)
$$

$R$ 을 적으려면 오차함수를 쓴다. $E(z)$ 는 $e^{-\pi t^2}$ 을 $0$ 부터 $z$ 까지 적분해 $2$ 를 곱한 함수이고, $a$ 는 $u$ 의 허수부를 $\tau$ 의 허수부로 나눈 값이다. 합은 반정수 $\nu$ 위에서 한다.

$$
R(u;\tau)=\sum_{\nu\in\mathbb Z+\frac12}\left\lbrace\mathrm{sgn}(\nu)-E\negthinspace\left((\nu+a)\sqrt{2\thinspace\mathrm{Im}\thinspace\tau}\right)\right\rbrace(-1)^{\nu-\frac12}e^{-2\pi i \nu u}q^{-\nu^2/2}
$$

보정의 내용은 $\mathrm{sgn}$ 을 오차함수로 매끄럽게 바꾸는 것이다. Ramanujan 의 mock theta 함수는 모두 $\mu$ 의 특수화나 다음 절의 부정부호 theta 급수로 적히므로, 이 두 완성이 열일곱 개를 함께 설명한다.

## 부정부호 theta 급수의 완성

부호수 $(r-1,1)$ 의 부정부호 이차형식(indefinite quadratic form) $Q$ 와 그 쌍선형형식 $B$ 를 잡는다. 모든 격자점 $n\in\mathbb Z^r$ 에 대해 $q^{Q(n)}$ 을 더하면 $Q$ 가 음수가 되는 방향 때문에 발산한다. 격자점을 잘라내는 조건으로 $Q$ 가 음수인 두 벡터 $c_1,c_2$ 를 잡는다.

$$
\Theta_{c_1,c_2}(\tau)=\sum_{n\in\mathbb Z^r}\tfrac12\left\lbrace\mathrm{sgn}(B(c_1,n))-\mathrm{sgn}(B(c_2,n))\right\rbrace q^{Q(n)}
$$

합은 수렴하지만 $\mathrm{sgn}$ 이 모듈러성을 깬다. 여기서도 $\mathrm{sgn}$ 을 오차함수로 바꾸면 모듈러가 회복되고 원래 급수가 그 완성의 정칙 부분이 된다. 앞의 $R$ 과 같은 조작이고, Zwegers 가 같은 논문에서 보였다.

## shadow 가 남기는 자유도

첨점에서 선형 지수 증가를 허용한 무게 $k$ 조화 Maass 형식 공간을 $H_k(\Gamma)$, 첨점에서 극을 허용하는 약정칙 모듈러 형식 공간을 $M_k^!(\Gamma)$ 로 쓴다. $\xi_k$ 는 $H_k(\Gamma)$ 에서 $M_{2-k}^!(\Gamma)$ 로 가는 전사 [선형사상](linear-maps.md)이고 핵은 $M_k^!(\Gamma)$ 다.

$$
0\to M_k^!(\Gamma)\to H_k(\Gamma)\xrightarrow{\ \xi_k\ } M_{2-k}^!(\Gamma)\to 0
$$

shadow 를 지정해도 $M_k^!$ 만큼의 자유가 남으므로 첨점에서의 극 차수를 제한해야 유한차원 문제가 되고, 계산에서는 주요부를 고정해 유일성을 얻는다.

## 계수의 증가와 원법

Bringmann–Ono 는 조화 Maass 형식에 Rademacher 형 수렴 급수를 세워 $f(q)$ 의 계수 $\alpha(n)$ 에 대한 정확 공식을 증명했다. $A_{2k}$ 는 Kloosterman 형 지수합이고 $I_{1/2}$ 는 변형 Bessel 함수다.

$$
\alpha(n)=\frac{\pi}{(24n-1)^{1/4}}\sum_{k\ge1}\frac{(-1)^{\lfloor (k+1)/2\rfloor}A_{2k}\bigl(n-\frac{k(1+(-1)^k)}{4}\bigr)}{k}\thinspace I_{1/2}\negthinspace\left(\frac{\pi\sqrt{24n-1}}{12k}\right)
$$

이 공식은 Andrews–Dragonette 추측(Andrews–Dragonette conjecture)이었다. [분할수](partitions.md) 쪽 원법의 계산이 재사용되고 [Kloosterman 합](kloosterman-sums.md) 자리에 다른 곱수계가 들어간다.

## 단위근에서의 점근

$q$ 가 단위근으로 갈 때 $\widehat h$ 는 모듈러이므로 변환법칙에서 점근 전개가 나온다. $h$ 는 $\widehat h$ 에서 $g^\ast$ 를 뺀 것이고 $g^\ast$ 는 그 극한에서 $y^{1-k}$ 규모이므로, $h$ 의 점근은 모듈러 형식의 점근과 주요항이 같고 차이는 한 차수 낮은 곳에 나타난다. Ramanujan 의 편지가 보고한 점근이 이 주요항이다.

## Ramanujan 의 17 개와 차수

Ramanujan 의 mock theta 함수는 전부 무게 $1/2$ 이고 shadow 는 무게 $3/2$ 의 단항 theta 급수다. 차수(order) 3, 5, 7 은 Ramanujan 이 붙인 이름이고, 차수에 따라 shadow 인 단항 theta 급수의 레벨이 다르다.

## 곱셈 구조의 부재

정칙 모듈러 형식은 무게에 대해 등급환을 이루지만 mock 쪽은 그렇지 않다. 두 조화 Maass 형식의 곱은 보정항끼리 곱할 때 $\bar\tau$ 에 대해 이차인 항이 생겨 $\Delta_k$ 의 핵을 벗어난다. mock 모듈러 형식은 환 안에서 다루는 대상이 아니라 shadow 를 통해 알려진 모듈러 형식과 이어 붙여 쓰는 대상이다.

## 조화 Maass 형식과 Maass 파형

고전적 Maass 파형은 $\Delta_0$ 의 [고윳값](eigenvalues.md)이 $0$ 이 아닌 고유함수이고 첨점에서 감쇠한다. 조화 Maass 형식은 고윳값이 $0$ 이며 첨점에서 지수적으로 자라도 된다. 전자는 Eisenstein 급수와 함께 $L^2$ 스펙트럼을 이루고 후자는 스펙트럼 바깥의 이산적 대상이다.

# 활용

- [Umbral moonshine](umbral-moonshine.md). K3 타원 종수를 $N=4$ 초등각 대수의 지표로 분해하면, 질량이 있는 긴 표현의 지표 앞 계수들이 mock 모듈러 형식을 이룬다. 23 개 사례 각각에서 shadow 가 [Niemeier 격자](niemeier-lattices.md)의 근계 theta 급수이며, 이 점이 괴물 달빛과의 차이다.
- 분할수의 계수 합동. rank [생성함수](generating-functions.md)의 합동이 mock 모듈러성으로 설명된다. [Dyson 의 rank](dyson-rank-crank.md) 는 mock 을, crank 는 보통 Jacobi 형식을 준다.
- 블랙홀 엔트로피. $N=4$ 끈이론에서 단일중심 BPS(Bogomolny–Prasad–Sommerfield) 상태의 축퇴도가 mock Jacobi 형식의 계수로 나온다. 다중중심 상태를 빼는 조작이 부정부호 theta 급수의 $\mathrm{sgn}$ 에 해당한다.
- Gross–Zagier 와 높이. Zagier 의 무게 $3/2$ Eisenstein 급수가 [Heegner 점](heegner-points.md) 높이 생성함수의 Eisenstein 부분으로 등장하고, Hurwitz 류수가 Heegner 점의 개수로 나타난다.

# 연관 문서

## 선수지식

- [theta 급수](theta-series.md)
- [Eisenstein 급수](eisenstein-series.md)

## 더 알아보기

- [Dyson 의 rank 와 crank](dyson-rank-crank.md)
- [Umbral moonshine](umbral-moonshine.md)
- [Borcherds 곱](borcherds-products.md)

#number_theory #complex_analysis #combinatorics
