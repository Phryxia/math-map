# 균등수렴

# 개요

**균등수렴(uniform convergence)** 은 함수열과 극한함수의 오차를 정의역 전체에서 동시에 통제하는 수렴이다. 예로 $[0,1]$ 에서 $x^n$ 은 $x\lt 1$ 인 점에서 $0$ 으로, $x=1$ 에서 $1$ 로 가므로 연속함수의 열이 불연속인 극한을 갖는다. 균등수렴은 모든 점에서의 오차 가운데 가장 큰 것이 $0$ 으로 가기를 요구해 이런 일을 막고, 극한함수의 연속성을 보존한다.

# 직관

$[0,1]$ 위의 $f_n(x)=x^n$ 을 본다. $x\lt 1$ 이면 $x^n$ 은 [수열의 극한](limits.md)으로 $0$ 에 가고, $x=1$ 이면 $1$ 이다. 연속함수들의 극한이 $x=1$ 에서 끊겨 [연속](continuity.md)이 아니다.

오차가 $0.01$ 보다 작아지는 항 번호를 점마다 구한다. $x=0.5$ 에서는 $0.5^7\approx 0.008$ 이라 $n\ge 7$ 이면 되고, $x=0.9$ 에서는 $n\ge 44$, $x=0.99$ 에서는 $n\ge 459$ 가 필요하다. 점이 $1$ 에 가까울수록 필요한 $n$ 이 한없이 커지므로 모든 점에 같은 $n$ 을 쓸 수 없다.

모든 점에 같은 항 번호가 통하는 수렴을 따로 구별한다. 극한함수 주위로 폭 $\varepsilon$ 의 띠를 그리면, 이 수렴에서는 어느 시점부터 모든 그래프가 띠 안에 들어간다. $x^n$ 의 그래프는 $1$ 근처에서 늘 띠 밖으로 나오고, 정의역을 $[0,1/2]$ 로 좁히면 오차의 최댓값이 $2^{-n}$ 이라 같은 $n$ 이 모든 점에 통한다.

# 정의

$X$ 는 집합, $f_n$ 과 $f$ 는 $X$ 에서 [실수](real-numbers.md)(또는 거리공간)로 가는 함수라 하자.

## 점별수렴

모든 $x\in X$ 에서 다음이 성립하면 $f_n$ 이 $f$ 로 **점별수렴(pointwise convergence)** 한다고 한다.

$$
\lim_{n \to \infty} f_n(x) = f(x) .
$$

논리 기호로 풀면, 임의의 $x$ 와 임의의 양수 $\varepsilon$ 에 대해 어떤 $N$ 이 존재하여 $n \ge N$ 이면 $|f_n(x) - f(x)| \lt\varepsilon$ 다. 여기서 $N$ 은 $x$ 와 $\varepsilon$ 에 모두 의존한다. 직관 절의 $x^n$ 은 $[0,1]$ 에서 $x\lt 1$ 일 때 $0$, $x=1$ 일 때 $1$ 인 함수로 점별수렴한다.

## 균등수렴

임의의 양수 $\varepsilon$ 에 대해 어떤 $N$ 이 존재하여, $n \ge N$ 이면 모든 $x$ 에 대해 $|f_n(x) - f(x)| \lt\varepsilon$ 다. 동치로

$$
\lim_{n \to \infty}\thinspace\sup_{x \in X}\thinspace|f_n(x) - f(x)| = 0 .
$$

이때 $f_n$ 이 $f$ 로 **균등수렴** 한다고 한다. 두 정의의 차이는 한정사(quantifier) 순서, 곧 $\forall x\thinspace\exists N$ 과 $\exists N\thinspace\forall x$ 다. $[0,1/2]$ 위의 $x^n$ 은 $\sup\vert x^n\vert=2^{-n}\to 0$ 이므로 $0$ 으로 균등수렴하고, $[0,1)$ 위의 $x^n$ 은 $\sup x^n=1$ 이므로 균등수렴하지 않는다.

## sup 노름

유계함수 전체의 공간 $B(X)$ 위에

$$
\Vert g \Vert_\infty = \sup_{x \in X} |g(x)|
$$

를 두면 이것은 노름이고, 균등수렴은 이 노름이 주는 [거리 공간](metric-spaces.md)에서의 수렴이다. $[0,1/2]$ 위에서 $\Vert x^n\Vert_\infty=2^{-n}$ 이다. $X$ 가 [위상 공간](topology.md)이고 $C_b(X)$ 를 유계연속함수 공간이라 하면, 아래 성질 절에서 보듯 $C_b(X)$ 는 이 노름에 대해 완비다.

## 균등 Cauchy 조건

$f_n$ 이 **균등 Cauchy(uniformly Cauchy)** 라는 것은 임의의 양수 $\varepsilon$ 에 대해 어떤 $N$ 이 존재하여 $m,n\ge N$ 이면 모든 $x$ 에서 $|f_n(x)-f_m(x)|\lt\varepsilon$ 라는 뜻이다. 목표 함수 $f$ 를 모르고도 균등수렴을 판정한다.

## 급수의 균등수렴

함수항 급수는 부분합의 함수열로 정의한다.

$$
S_N(x) = \sum_{n=1}^{N} u_n(x), \qquad \sum_{n=1}^{\infty} u_n\quad\text{균등수렴} \iff S_N\quad\text{균등수렴}.
$$

# 성질

## 완비성

$X$ 가 임의의 집합일 때, 유계함수 공간은 sup 노름에 대해 [완비](completeness.md)다. 즉 균등 Cauchy 함수열은 균등수렴한다.

증명의 요지. 각 $x$ 를 고정하면 $f_n(x)$ 는 실수의 Cauchy 수열이므로 완비성으로 극한 $f(x)$ 가 존재한다. 균등 Cauchy 조건식에서 $m$ 을 무한대로 보내면 $n \ge N$ 인 모든 $n$ 과 모든 $x$ 에서 $|f_n(x) - f(x)| \le \varepsilon$ 를 얻는다. 이것이 균등수렴이다.

## 연속성 보존

$f_n$ 이 연속이고 $f$ 로 균등수렴하면 $f$ 는 연속이다.

증명의 요지. 고전적인 3분할(three epsilon) 논법이다. 점 $a$ 근방에서

$$
|f(x) - f(a)| \le |f(x) - f_n(x)| + |f_n(x) - f_n(a)| + |f_n(a) - f(a)| .
$$

첫째와 셋째 항은 균등수렴으로 $n$ 을 크게 잡아 $x$ 와 무관하게 $\varepsilon/3$ 미만으로 만든다. $n$ 을 고정한 뒤 $f_n$ 의 연속성으로 $x$ 를 $a$ 에 충분히 가깝게 하면 가운데 항도 $\varepsilon/3$ 미만이 된다.

따라서 유계연속함수 공간 $C_b(X)$ 는 $B(X)$ 의 닫힌 부분공간이고, 완비다. 이 사실이 [축약사상 고정점 정리](banach-fixed-point.md)를 함수공간에 적용해 [상미분방정식](ordinary-differential-equations.md)의 해의 존재성을 증명하는 Picard 반복의 기반이 된다.

## 적분과 극한의 교환

유계 닫힌 구간 $[a,b]$ 위에서 [Riemann 적분](riemann-integral.md) 가능한 $f_n$ 이 $f$ 로 균등수렴하면 $f$ 도 적분가능하고

$$
\lim_{n \to \infty} \int_a^b f_n(x) \thinspace dx = \int_a^b f(x) \thinspace dx .
$$

증명의 요지. 오차 평가가 한 줄이다.

$$
\Big| \int_a^b f_n - \int_a^b f \Big| \le \int_a^b |f_n - f| \le (b-a) \thinspace \Vert f_n - f \Vert_\infty \to 0 .
$$

증명에 구간 길이의 유한성이 쓰인다. 무한 구간에서는 균등수렴만으로 적분 교환이 성립하지 않는다. $f_n$ 을 $[0,n]$ 위에서 $1/n$ 으로 두면 sup 노름은 0 으로 가지만 적분이 항상 1 이다. 이런 상황은 [지배 수렴 정리](dominated-convergence.md)나 [균등적분가능성](uniform-integrability.md)이 다룬다.

## 미분과의 관계

균등수렴은 미분을 보존하지 않는다. $f_n(x)=\sin(nx)/n$ 은 0 으로 균등수렴하지만 도함수 $\cos(nx)$ 는 어디에서도 수렴하지 않는다. [Weierstrass 함수](weierstrass-function.md)는 매끄러운 함수들의 균등극한이면서 어디에서도 미분불가능하다.

올바른 정리는 도함수 쪽에 균등수렴을 요구한다.

$f_n$ 이 $[a,b]$ 위에서 미분가능하고 어떤 한 점 $c$ 에서 $f_n(c)$ 가 수렴하며 도함수열 $f_n'$ 이 균등수렴하면, $f_n$ 이 어떤 $f$ 로 균등수렴하고 $f'=\lim f_n'$ 이다.

증명의 요지. [평균값 정리](mean-value-theorem.md)를 차 $f_n - f_m$ 에 적용하면

$$
|(f_n - f_m)(x) - (f_n - f_m)(y)| \le |x - y| \thinspace \Vert f_n' - f_m' \Vert_\infty
$$

이므로 $f_n$ 이 균등 Cauchy 이고, [미적분학의 기본 정리](fundamental-calculus.md)로 도함수의 극한이 극한의 도함수임을 확인한다. 미분을 다룰 때는 한 단계 위인 도함수열에서 균등수렴을 확보해야 한다.

## Weierstrass M-test

Weierstrass M 판정법(Weierstrass M-test)은 다음이다. 각 $n$ 에 대해 상수 $M_n$ 이 있어 모든 $x$ 에서 $|u_n(x)|\le M_n$ 이고 $\sum M_n$ 이 수렴하면, 급수 $\sum u_n$ 은 균등수렴하고 절대수렴한다.

증명의 요지. 부분합의 차를 $\sum_{k=m+1}^{n}M_k$ 로 눌러 균등 Cauchy 조건을 확인한다. [멱급수](power-series.md)가 수렴반경 내부의 닫힌 원판에서 균등수렴하는 것이 M-test 의 따름이다.

## Dini 정리

점별수렴이 균등수렴이 되는 조건이다.

Dini 정리(Dini's theorem)는 다음이다. $K$ 가 콤팩트, $f_n$ 과 $f$ 가 연속, $f_n$ 이 $f$ 로 점별수렴하며 각 점에서 $f_n(x)$ 가 $n$ 에 대해 단조이면, 수렴은 균등하다.

증명의 요지. $g_n = |f_n - f|$ 는 연속이고 점별로 0 으로 단조 감소한다. 임의의 $\varepsilon$ 에 대해 열린집합 $U_n = \lbrace x : g_n(x) \lt\varepsilon\rbrace$ 는 증가하는 열린덮개이고, [콤팩트성](compactness.md)으로 유한 부분덮개가 있으므로 어떤 $N$ 에서 $U_N$ 이 $K$ 전체를 덮는다. 단조성으로 그 이후 모든 $n$ 에서도 성립한다.

세 가정 중 하나라도 빼면 거짓이다. $x^n$ 은 $[0,1)$ 위에서 단조이지만 정의역이 콤팩트가 아니고, $[0,1]$ 위에서는 극한함수의 연속성 가정이 깨진다.

## 반례 모음

| 함수열 ([0,1] 위) | 점별 극한 | 균등? | 무엇이 깨지는가 |
| --- | --- | --- | --- |
| $x^n$ | 불연속 계단 | 아니오 | 연속성 |
| $n x (1-x)^n$ | 0 | 아니오 | 봉우리 높이가 상수로 남음 |
| $n^2 x (1-x)^n$ | 0 | 아니오 | 적분이 발산, 적분 교환 실패 |
| $\sin(nx)/n$ | 0 | 예 | 미분은 보존 안 됨 |
| $x/n$ | 0 | 예 | 문제 없음 |

두 번째 예에서 $f_n$ 의 최댓값이 $1/e$ 근처의 상수로 수렴하므로 sup 노름이 0 으로 가지 않는다. 세 번째 예는 적분이 $n^2/((n+1)(n+2))$ 로 1 에 수렴해 점별 극한 0 의 적분과 다르다.

# 활용

## 함수 근사와 급수 전개

- Weierstrass 근사 정리. 콤팩트 구간 위의 연속함수는 다항식으로 균등근사된다. Bernstein 다항식에 [큰 수의 법칙](law-of-large-numbers.md)을 적용하는 확률적 증명이 유명하다.
- 멱급수. 수렴반경 내부에서 균등수렴하므로 항별 미분과 적분이 정당화된다.
- [Fourier 급수](fourier-series.md). 균등수렴은 일반적으로 보장되지 않고(연속함수의 Fourier 급수가 발산할 수 있다), [Gibbs 현상](gibbs-phenomenon.md)이 불연속점 근처에서 균등수렴을 막는다. 그래서 [내적 공간](inner-product-spaces.md)의 $L^2$ 수렴을 대신 쓴다.

## 해석학에서의 쓰임

- 미분방정식. Picard–Lindelöf 정리는 연속함수 공간의 완비성과 축약사상 고정점 정리를 쓰며, 반복열의 균등수렴이 해를 만든다.
- 함수해석. sup 노름 공간 $C(K)$ 는 [Banach 공간](banach-spaces.md)의 기본 예이고, [Arzelà–Ascoli 정리](arzela-ascoli.md)가 $C(K)$ 의 콤팩트 집합을 균등유계성과 등연속성(equicontinuity)으로 특징짓는다. 등연속성은 정의역 방향의 균등화이며 균등적분가능성이 $L^1$ 에서 하는 역할과 구조가 같다.[^1]
- [정칙함수](holomorphic-functions.md). 복소해석에서는 콤팩트 집합 위의 균등수렴만으로 극한이 정칙이고 도함수열도 수렴한다([Morera 정리](morera-theorem.md)로 증명되는 Weierstrass 수렴 정리). Cauchy 적분 공식이 미분을 적분으로 바꾸므로 실해석과 달리 미분이 보존된다.[^2]

[^1]: Walter Rudin, *Principles of Mathematical Analysis*, 3rd ed., McGraw-Hill, 7장 (Sequences and Series of Functions), https://archive.org/details/RudinW.PrinciplesOfMathematicalAnalysis3e
[^2]: Terence Tao, *Analysis II*, Hindustan Book Agency, 3장 (Uniform convergence), https://terrytao.wordpress.com/books/analysis-ii/

# 연관 문서

## 선수지식

- [연속함수](continuity.md)
- [수열의 극한](limits.md)

## 더 알아보기

### 실함수와 근사

- [멱급수](power-series.md)
- [Stone–Weierstrass 정리](stone-weierstrass.md)
- [Egorov 정리](egorov-theorem.md)
- [공간 채움 곡선](space-filling-curves.md)
- [Weierstrass 함수](weierstrass-function.md)
- [Gibbs 현상](gibbs-phenomenon.md)

### 복소해석

- [Morera 정리](morera-theorem.md)
- [Runge 정리](runge-theorem.md)

#analysis #functional_analysis #probability
