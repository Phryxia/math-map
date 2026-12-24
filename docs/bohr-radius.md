# Bohr 반지름

# 개요

**Bohr 반지름(Bohr radius)** 은 단위원판에서 절댓값이 $1$ 보다 작은 모든 해석함수에 대해, 멱급수의 항마다 절댓값을 씌워 더한 합이 $1$ 을 넘지 않는 가장 큰 반지름이고, 그 값은 $1/3$ 이다. 함수의 값 $f(z)=\sum a_nz^n$ 은 항끼리 상쇄되어 작을 수 있지만, 항의 절댓값을 모두 더한 $\sum\lvert a_n\rvert\lvert z\rvert^n$ 은 상쇄가 없어 $1$ 을 넘을 수 있다. 원판 끝에서는 실제로 넘는 함수가 있고, Bohr 의 정리는 $\lvert z\rvert\le 1/3$ 이면 어느 함수에서도 넘지 않음을 준다. 증명은 [Schwarz–Pick 보조정리](schwarz-pick-lemma.md)에서 나오는 계수 추정 $\lvert a_n\rvert\le 1-\lvert a_0\rvert^2$ 하나로 끝난다.

# 직관

원판의 자기동형 $f(z)=\dfrac{1/2-z}{1-z/2}$ 는 원판을 원판으로 보내므로 $\lvert f\rvert\lt 1$ 이다. 등비급수로 펼치면 다음과 같다.

$$
f(z)=\frac12-\frac34\sum_{k\ge 1}\Bigl(\frac12\Bigr)^{k-1}z^k
$$

$\lvert z\rvert=r$ 에서 항의 절댓값의 합은 다음이다.

$$
\frac12+\frac34\cdot\frac{r}{1-r/2}
$$

$r=1/3$ 이면 $r/(1-r/2)=2/5$ 라 합이 $1/2+(3/4)(2/5)=0.8$ 로 $1$ 보다 작다. $r=1/2$ 이면 $r/(1-r/2)=2/3$ 이라 합이 $1/2+(3/4)(2/3)=1$ 이 된다. $r\gt 1/2$ 이면 합이 $1$ 을 넘는다. 함수의 값은 원판 안에서 늘 $1$ 보다 작은데도, 부호가 다른 항의 상쇄를 지우면 $r=1/2$ 부터 $1$ 을 넘는다.

$1/2$ 자리에 $1$ 에 가까운 $\alpha$ 를 넣으면 합이 $1$ 을 넘기 시작하는 반지름이 $1/(1+2\alpha)$ 로 $1/3$ 에 다가간다. 그래서 모든 함수에 통하는 반지름은 $1/3$ 보다 클 수 없다.

# 정의

$\mathbb D=\lbrace z:\lvert z\rvert\lt 1\rbrace$ 위의 해석함수 $f(z)=\sum_{n\ge 0}a_nz^n$ 에 대해 다음 합을 둔다.

$$
M_f(r)=\sum_{n\ge 0}\lvert a_n\rvert r^n,\qquad 0\le r\lt 1
$$

$\mathbb D$ 에서 $\lvert f\rvert\lt 1$ 인 모든 해석함수 $f$ 와 $0\le r\le r_0$ 에 대해 $M_f(r)\le 1$ 이 되는 가장 큰 $r_0$ 을 Bohr 반지름이라 한다. 직관 절의 $f$ 는 $M_f(1/3)=0.8$, $M_f(1/2)=1$ 이다.

# 성질

## 계수 추정

$\mathbb D$ 에서 $\lvert f\rvert\lt 1$ 이면 $n\ge 1$ 마다 $\lvert a_n\rvert\le 1-\lvert a_0\rvert^2$ 이다[^1].

증명. $n=1$ 은 Schwarz–Pick 보조정리를 원점에 쓴 $\lvert f'(0)\rvert\le 1-\lvert f(0)\rvert^2$ 이다. 일반 $n$ 에서는 $\omega=e^{2\pi i/n}$ 이라 하고, $w\in\mathbb D$ 의 $n$ 제곱근 $\zeta$ 하나로 다음 함수를 둔다.

$$
F(w)=\frac1n\sum_{j=0}^{n-1}f(\omega^j\zeta)
$$

$\sum_j\omega^{jk}$ 는 $n$ 이 $k$ 를 나누면 $n$, 아니면 $0$ 이므로 다음이 나온다.

$$
F(w)=a_0+a_nw+a_{2n}w^2+\cdots
$$

이 식은 어느 제곱근 $\zeta$ 를 골라도 같고, $F$ 는 $\mathbb D$ 에서 해석적이다. $\lvert f\rvert\lt 1$ 인 값들의 평균이므로 $\lvert F\rvert\lt 1$ 이다. $F$ 에 $n=1$ 의 경우를 쓰면 다음이 나온다.

$$
\lvert a_n\rvert=\lvert F'(0)\rvert\le 1-\lvert F(0)\rvert^2=1-\lvert a_0\rvert^2
$$

## Bohr 의 정리

정리. $\mathbb D$ 에서 $\lvert f\rvert\lt 1$ 이면 $0\le r\le 1/3$ 에서 $M_f(r)\le 1$ 이다. 상수 $1/3$ 은 더 크게 할 수 없다. 처음 증명은 $r\le 1/6$ 까지였고 $1/3$ 은 M. Riesz, I. Schur, N. Wiener 가 따로 얻었다[^1].

증명. $x=\lvert a_0\rvert$ 로 두고 계수 추정을 쓰면 다음이 나온다.

$$
M_f(r)\le x+(1-x^2)\sum_{k\ge 1}r^k=x+(1-x^2)\frac{r}{1-r}
$$

$r/(1-r)$ 은 $r$ 에 대해 증가하고 $r=1/3$ 에서 $1/2$ 이므로, $r\le 1/3$ 이면 다음이 성립한다.

$$
M_f(r)\le x+\frac{1-x^2}{2}=1-\frac{(1-x)^2}{2}\le 1
$$

## 1/3 의 최선성

$0\lt\alpha\lt 1$ 에 대해 $\varphi_\alpha(z)=(\alpha-z)/(1-\alpha z)$ 는 $\mathbb D$ 를 $\mathbb D$ 로 보내고, 다음과 같이 펼쳐진다.

$$
\varphi_\alpha(z)=\alpha-(1-\alpha^2)\sum_{k\ge 1}\alpha^{k-1}z^k
$$

그래서 $M_{\varphi_\alpha}(\rho)=\alpha+(1-\alpha^2)\rho/(1-\alpha\rho)$ 이다. $M_{\varphi_\alpha}(\rho)\gt 1$ 을 정리하면 $(1-\alpha^2)\rho\gt(1-\alpha)(1-\alpha\rho)$, 곧 $(1+\alpha)\rho\gt 1-\alpha\rho$ 이고, 이것은 $\rho\gt 1/(1+2\alpha)$ 와 같다[^1]. $\alpha\to 1$ 이면 $1/(1+2\alpha)\to 1/3$ 이므로 $1/3$ 보다 큰 반지름은 어떤 $\varphi_\alpha$ 에서 깨진다. 직관 절의 함수는 $\alpha=1/2$ 인 경우다.

## 유계 함수 일반

$f$ 가 $\mathbb D$ 에서 유계이고 $\Vert f\Vert\_\infty=\sup\lvert f\rvert$ 이면, $f/(\Vert f\Vert\_\infty+\varepsilon)$ 에 정리를 쓰고 $\varepsilon\to 0$ 으로 보내 $r\le 1/3$ 에서 $M_f(r)\le\Vert f\Vert\_\infty$ 를 얻는다.

## 여러 변수

$n$ 변수 멱급수가 단위 다원판 $\lbrace z:\max_j\lvert z_j\rvert\lt 1\rbrace$ 에서 절댓값 $1$ 이하이면, 더 작은 다원판에서 항의 절댓값의 합이 $1$ 이하가 된다. 그런 다원판의 가장 큰 반지름 $K_n$ 은 $n\gt 1$ 에서 다음 범위에 있다[^2].

$$
\frac{1}{3\sqrt n}\lt K_n\lt 2\sqrt{\frac{\log n}{n}}
$$

# 활용

- 계수와 값의 비교. 멱급수의 계수 크기에서 함수의 최댓값을 어림할 때, 반지름 $1/3$ 안에서는 계수 절댓값의 합이 최댓값을 넘지 않는다는 반대 방향의 비교를 준다.
- Schwarz–Pick 보조정리의 쓰임. 계수 추정은 원점에서의 도함수 상한을 $n$ 제곱근 평균으로 모든 계수에 옮기는 방법이고, 같은 평균이 원판 위 해석함수의 다른 계수 추정에도 쓰인다.

[^1]: Y. Abu Muhanna, R. M. Ali, S. Ponnusamy, "On the Bohr inequality", arXiv:1612.00597.
[^2]: H. P. Boas, D. Khavinson, "Bohr's power series theorem in several variables", arXiv:math/9606203.

# 연관 문서

## 선수지식

- [Schwarz–Pick 보조정리](schwarz-pick-lemma.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complex_analysis #analysis
