# Bergman 공간

# 개요

**Bergman 공간(Bergman space)** 은 단위원판의 정칙함수 가운데 원판 전체에서 절댓값의 제곱을 넓이로 적분한 값이 유한한 것들의 공간이다. $(1-z)^{-1/2}$ 는 점 $1$ 근처에서 커져서 원 위의 제곱 평균이 반지름 $r\to 1$ 에서 무한대로 가므로 [Hardy 공간](hardy-spaces.md) $H^2$ 에 들지 않는다. 원판의 넓이로 적분하면 유한하므로 이 함수는 Bergman 공간에 든다. 경계값이 없는 정칙함수도 원판 안의 값만으로 크기를 재어 [Hilbert 공간](hilbert-spaces.md)에 넣는 방법이다.

# 직관

$f(z)=a_0+a_1z+a_2z^2+\cdots$ 의 넓이 적분을 계수로 적는다. [극좌표](polar-coordinates.md) $z=re^{i\theta}$ 에서 서로 다른 $n,m$ 의 $z^n\bar z^m$ 은 $\theta$ 로 적분하면 $0$ 이므로, 각 단항식만 계산하면 되고 그 값은 다음 식으로 나온다.

$$
\frac1\pi\int_{\mathbb D}\vert z^n\vert^2\thinspace dA=\frac1\pi\int_0^{2\pi}\int_0^1r^{2n}\thinspace r\thinspace dr\thinspace d\theta=\frac{1}{n+1}
$$

그래서 $\vert f\vert^2$ 의 넓이 적분을 $\pi$ 로 나눈 값은 $\vert a_n\vert^2/(n+1)$ 을 모든 $n$ 에 걸쳐 더한 합이다. $H^2$ 의 노름은 $\vert a_n\vert^2$ 의 합이므로, 그와 비교하면 $n$ 차 계수에 $1/(n+1)$ 의 무게가 매겨진다.

$(1-z)^{-1/2}$ 의 계수는 $n^{-1/2}$ 정도로 줄어든다. $1/n$ 의 합은 발산하므로 $H^2$ 에 들지 않고, $1/n^2$ 의 합은 수렴하므로 넓이 적분은 유한하다. $1/(1-z)$ 는 계수가 모두 $1$ 이고 $1/(n+1)$ 의 합이 발산하므로 넓이 적분도 무한하다.

# 정의

$\mathbb D$ 위의 넓이 측도를 $\pi$ 로 나눈 $dA/\pi$ 는 원판 전체에 $1$ 을 준다. $1\le p\lt\infty$ 일 때 **Bergman 공간** $A^p$ 는 $\mathbb D$ 의 정칙함수 $f$ 가운데 다음 값이 유한한 것들의 집합이다.

$$
\Vert f\Vert_{A^p}^p=\frac1\pi\int_{\mathbb D}\vert f(z)\vert^p\thinspace dA(z)
$$

$A^2$ 는 $L^2(\mathbb D,dA/\pi)$ 의 부분공간이고, 내적 $\langle f,g\rangle$ 는 $f\bar g$ 의 넓이 적분을 $\pi$ 로 나눈 값이다. 직관 절의 계산에서 $\sqrt{n+1}\thinspace z^n$ 들이 $A^2$ 의 정규직교기저다. $H^2\subseteq A^2$ 이고, $(1-z)^{-1/2}$ 는 $A^2$ 에 들고 $H^2$ 에 들지 않는다.

# 성질

## 점 평가의 유계성

$f\in A^2$ 와 $z\in\mathbb D$ 에서 다음 부등식이 성립한다.

$$
\vert f(z)\vert\le\frac{\Vert f\Vert_{A^2}}{1-\vert z\vert^2}
$$

증명은 $f(z)$ 를 계수 꼴로 쓰고 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 쓰는 데서 시작한다. $a_n z^n$ 을 $a_n/\sqrt{n+1}$ 과 $\sqrt{n+1}\thinspace z^n$ 의 곱으로 나누면 다음 부등식이 나온다. 두 합은 $n\ge 0$ 에 걸친다.

$$
\vert f(z)\vert^2\le\sum\frac{\vert a_n\vert^2}{n+1}\cdot\sum(n+1)\vert z\vert^{2n}=\frac{\Vert f\Vert_{A^2}^2}{(1-\vert z\vert^2)^2}
$$

$A^2$ 에서 수렴하는 함수열은 원판의 콤팩트 집합에서 균등수렴하고 극한이 정칙이므로, $A^2$ 는 $L^2(\mathbb D,dA/\pi)$ 의 닫힌 부분공간이고 Hilbert 공간이다.

## 재생핵

점 평가가 유계이므로 Riesz 표현에서 각 $w$ 마다 모든 $f$ 에 대해 $f(w)=\langle f,K_w\rangle$ 인 $K_w\in A^2$ 가 있다. $K_w(z)=K(z,w)$ 로 쓰고 정규직교기저로 적으면 다음 식이 된다. 합은 $n\ge 0$ 에 걸친다.

$$
K(z,w)=\sum(n+1)z^n\bar w^n=\frac{1}{(1-z\bar w)^2}
$$

이것을 원판의 **Bergman 핵(Bergman kernel)** 이라 한다. $H^2$ 의 재생핵 $1/(1-z\bar w)$ 의 제곱이다. 점 평가 부등식의 등호는 $f$ 가 $K_z$ 의 상수배일 때 성립한다.

## Bergman 사영

$L^2(\mathbb D,dA/\pi)$ 에서 $A^2$ 로 가는 직교사영은 다음 적분이다.

$$
Pg(z)=\frac1\pi\int_{\mathbb D}\frac{g(w)}{(1-z\bar w)^2}\thinspace dA(w)
$$

이것을 **Bergman 사영(Bergman projection)** 이라 한다. $P$ 는 $1\lt p\lt\infty$ 에서 $L^p$ 에서 $A^p$ 로 유계이고, $p=1$ 에서는 유계가 아니다[^1].

## Carleson 측도의 상자 조건

원판의 유한한 양의 측도 $\mu$ 를 생각한다. 어떤 상수 $C$ 가 있어 모든 $f\in A^2$ 에서 $\vert f\vert^2$ 의 $\mu$ 적분이 $C\Vert f\Vert_{A^2}^2$ 이하일 필요충분조건은, 어떤 상수 $C'$ 이 있어 경계의 모든 호 $I$ 위 상자 $S(I)$ 에서 $\mu(S(I))\le C'\vert I\vert^2$ 라는 것이다[^2]. [Carleson 측도](carleson-measures.md)의 조건에서 $\vert I\vert$ 가 $\vert I\vert^2$ 로 바뀐다.

## 영점 집합

$H^2$ 의 함수의 영점 $z_k$ 는 [Blaschke 곱](blaschke-products.md)의 조건, 곧 $1-\vert z_k\vert$ 의 합이 유한하다는 조건을 만족하고, 이 조건을 만족하는 점열은 모두 어떤 $H^2$ 함수의 영점 집합이다. $A^2$ 에는 이 조건을 어기는 영점 집합이 있다. 또 두 $A^2$ 영점 집합의 합집합이 $A^2$ 영점 집합이 아닌 경우가 있다[^3].

## 등각사상의 Bergman 핵

단순연결 영역 $\Omega$ 위에서도 넓이를 $\pi$ 로 나눈 측도로 Bergman 공간과 핵 $K_\Omega$ 를 정의한다. $\varphi:\Omega\to\mathbb D$ 가 [Riemann 사상정리](riemann-mapping-theorem.md)의 등각사상이면 다음 등식이 성립한다.

$$
K_\Omega(z,w)=\frac{\varphi'(z)\thinspace\overline{\varphi'(w)}}{\bigl(1-\varphi(z)\overline{\varphi(w)}\bigr)^2}
$$

$\varphi(a)=0$, $\varphi'(a)\gt 0$ 으로 정규화하면 $K_\Omega(z,a)=\varphi'(z)\varphi'(a)$ 이므로 핵에서 사상이 정해진다.

# 활용

- Bergman 계량. $\partial\bar\partial\log K(z,z)$ 를 길이의 무게로 쓴 계량을 Bergman 계량(Bergman metric)이라 한다. 원판에서 $K(z,z)=(1-\vert z\vert^2)^{-2}$ 이므로 이 계량은 $2/(1-\vert z\vert^2)^2$ 이고, [Schwarz–Pick 보조정리](schwarz-pick-lemma.md)의 Poincaré 계량의 상수배다. 여러 복소변수의 영역에서 같은 정의로 정칙 자기동형이 거리를 보존하는 계량이 된다.
- 연산자 이론. $A^2$ 위에서 $z$ 를 곱하는 연산자의 닫힌 불변 부분공간 $M\ne\lbrace 0\rbrace$ 은 Beurling 정리처럼 내부 함수 하나로 적히지 않는다. $H^2$ 에서는 $M\ominus zM$ 의 차원이 언제나 $1$ 인데, $A^2$ 에서는 이 차원이 $1$ 부터 무한대까지 모든 값을 갖는다.
- 등각사상의 계산. 영역의 Bergman 핵을 다항식 기저의 Gram–Schmidt 정규직교화로 근사하고 위 공식으로 Riemann 사상을 근사한다.

[^1]: H. Hedenmalm, B. Korenblum, K. Zhu, *Theory of Bergman Spaces*, Springer, 2000, 1 장.

[^2]: W. W. Hastings, "A Carleson measure theorem for Bergman spaces", Proceedings of the American Mathematical Society 52 (1975).

[^3]: C. Horowitz, "Zeros of functions in the Bergman spaces", Duke Mathematical Journal 41 (1974).

# 연관 문서

## 선수지식

- [Hardy 공간](hardy-spaces.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complex_analysis #functional_analysis #analysis
