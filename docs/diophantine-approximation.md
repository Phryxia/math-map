# Diophantine 근사

# 개요

**Diophantine 근사(Diophantine approximation)** 는 [실수](real-numbers.md)를 분모가 작은 분수로 얼마나 가깝게 적을 수 있는지를 다루는 분야다. $\sqrt 2$ 를 분모가 $12$ 인 분수로 적으면 $17/12$ 이고 오차는 약 $0.0025$ 로, $1/12^2$ 보다 작다. 분모 $q$ 를 키울 때 오차가 $1/q^2$ 보다 빨리 줄어드는 분수가 얼마나 있는지는 수마다 다르다. Diophantine 근사는 이 오차가 줄어드는 빠르기로 수를 분류해, 어떤 수가 대수적 수인지 초월수인지를 가리는 데 쓴다.

# 직관

실수가 대수적인지 초월적인지 판정하려 한다. 정의대로 하려면 그 수를 근으로 갖는 정수계수 다항식이 하나도 없음을 보여야 하는데 모든 차수의 모든 다항식을 확인할 수는 없으므로, 대신 유리수 근사가 얼마나 잘 되는지 잰다. 유리수 $a/b$ 와 다른 유리수 $p/q$ 의 거리는 통분하면 $\vert aq - bp \vert/(bq)$ 이고 분자가 $0$ 이 아닌 정수이므로 $1/(bq)$ 이상이다. $\sqrt 2$ 로 같은 계산을 하면 $\vert \sqrt 2 - p/q\vert$ 에 $\sqrt 2 + p/q$ 를 곱해 $\vert 2q^2 - p^2\vert/q^2$ 가 되고 분자가 $1$ 이상이며, $p/q$ 가 $\sqrt 2$ 근처에 있으면 $\sqrt 2 + p/q \lt 3$ 이므로 오차가 $1/(3q^2)$ 보다 크다.

두 계산이 같은 모양이다. 정수계수 다항식 $f$ 의 근에서는 $f(p/q)$ 의 분자가 $0$ 이 아닌 정수이므로 $\vert f(p/q)\vert \ge q^{-d}$ 이고, 차수가 $d$ 인 대수적 수는 $q^{-d}$ 규모보다 훨씬 좋게 근사되지 않는다. 그러면 어떤 $d$ 를 잡아도 $q^{-d}$ 보다 좋은 근사를 무한히 갖는 수는 어느 차수의 대수적 수도 아니다.

$\ell = \sum_{k \ge 1} 10^{-k!}$ 를 $n$ 항에서 끊으면 분모가 $q = 10^{n!}$ 이다. 오차는 다음 항이 지배해 $10^{-(n+1)!} = q^{-(n+1)}$ 규모이므로, $n$ 을 키우면 지수가 얼마든지 커진다. 그래서 $\ell$ 은 대수적 수가 아니다.

# 정의

## 근사 지수

[무리수](irrational-numbers.md) $\alpha$ 의 **근사 지수(irrationality exponent)** 는 다음 값이다. 무리수 측도(irrationality measure)라고도 한다.

$$
\mu(\alpha) \thinspace=\thinspace \sup\lbrace \mu \gt 0 \thinspace\mid\thinspace 0 \lt \left\vert \alpha - \frac{p}{q}\right\vert \lt \frac{1}{q^{\mu}} \text{ 인 기약분수 } p/q \text{ 가 무한히 많다}\rbrace
$$

직관 절의 계산에서 $\vert\sqrt2-p/q\vert\gt 1/(3q^2)$ 이므로 $\mu\gt2$ 인 근사는 유한 개뿐이고 $\mu(\sqrt2)\le2$ 다.

## Liouville 수

$\mu(\alpha) = \infty$ 인 실수를 **Liouville 수(Liouville number)** 라 한다. 곧 모든 양의 정수 $n$ 에 대해 $0 \lt \vert \alpha - p/q\vert \lt q^{-n}$ 인 기약분수가 존재하는 수다. 직관 절의 $\ell=\sum_{k\ge1}10^{-k!}$ 가 Liouville 수다.

## 나쁘게 근사되는 수

$\Vert x\Vert$ 를 $x$ 와 가장 가까운 정수의 거리라 할 때, 다음을 만족하는 $\alpha$ 를 **나쁘게 근사되는 수(badly approximable number)** 라 한다.

$$
\inf_{q \ge 1} q \Vert q\alpha\Vert \thinspace\gt\thinspace 0
$$

직관 절의 부등식에서 $q\Vert q\sqrt2\Vert\ge 1/3$ 이므로 $\sqrt 2$ 는 나쁘게 근사되는 수다.

# 성질

## 근사 지수의 하한

[연분수](continued-fractions.md)의 수렴분이 $\vert \alpha - p_k/q_k\vert \lt q_k^{-2}$ 를 주므로 모든 무리수에서 $\mu(\alpha) \ge 2$ 다. 정의 절과 합치면 $\mu(\sqrt2)=2$ 다.

$\alpha$ 가 나쁘게 근사되는 수인 것은 연분수 전개의 몫 $a_k$ 가 유계인 것과 동치다. $\sqrt2=\lbrack1;2,2,2,\dots\rbrack$ 이 그 예다.

## Liouville 부등식

$\alpha$ 가 차수 $d \ge 2$ 인 대수적 수이면 상수 $c(\alpha) \gt 0$ 이 있어 모든 기약분수 $p/q$ 에 대해 $\vert \alpha - p/q\vert \ge c(\alpha) q^{-d}$ 다[^1].

증명. $\alpha$ 의 [최소다항식](minimal-polynomial.md)을 정수계수 $f$ 로 잡는다. $f$ 는 기약이므로 $f(p/q) \neq 0$ 이고, $q^d f(p/q)$ 가 $0$ 이 아닌 정수이므로 $\vert f(p/q)\vert \ge q^{-d}$ 다. [평균값 정리](mean-value-theorem.md)로 다음을 만족하는 $\xi$ 가 두 점 사이에 있다.

$$
f(p/q) = f(p/q) - f(\alpha) = f'(\xi)(p/q - \alpha)
$$

그리고 $\vert \alpha - p/q\vert \le 1$ 인 범위에서 $\vert f'\vert$ 의 최댓값을 $M$ 이라 하면 $q^{-d} \le M \vert \alpha - p/q\vert$ 다.

그 결과 Liouville 수는 초월수다. 특히 $\sum_{k \ge 1} 10^{-k!}$ 가 초월수다.

## Roth 정리

[Roth 정리](roth-theorem.md)는 $\alpha$ 가 대수적 무리수이고 $\varepsilon \gt 0$ 이면 $\vert \alpha - p/q\vert \lt q^{-2-\varepsilon}$ 을 만족하는 기약분수가 유한 개라는 정리다[^2]. 따라서 대수적 무리수의 근사 지수는 $2$ 다.

Liouville 의 지수 $d$ 를 Thue 가 $d/2 + 1$ 로, Siegel 과 Dyson 이 더 낮추었고 Roth 가 $2$ 로 낮추었다. 증명은 여러 변수의 보조 다항식과 그 소멸 차수의 상한으로 모순을 만든다. 이 증명은 예외 분수의 개수를 한정하지만 그 크기의 상한을 계산하지 않고, 상한을 계산할 수 있는 형태의 증명은 알려져 있지 않다[^3].

## 측도론적 이분법

Khinchin 정리(Khinchin's theorem)는 다음과 같다[^4]. $\psi$ 가 양의 값을 갖는 단조 감소 함수일 때, $\vert \alpha - p/q\vert \lt \psi(q)/q$ 를 만족하는 기약분수를 무한히 많이 갖는 $\alpha$ 의 집합은 $\sum_{q \ge 1} \psi(q)$ 가 발산하면 [측도](measure.md)가 전체이고 수렴하면 측도가 $0$ 이다.

$\psi(q) = q^{-1-\varepsilon}$ 을 넣으면 급수가 수렴하므로, 거의 모든 실수의 근사 지수가 $2$ 다. $\psi(q)=c/q$ 는 모든 $c$ 에서 급수가 발산하므로 나쁘게 근사되는 수 전체의 집합은 측도가 $0$ 이다. Liouville 수 전체의 집합도 측도가 $0$ 이다.

[Hausdorff 차원](hausdorff-dimension.md)은 둘이 다르다. 나쁘게 근사되는 수의 집합은 차원이 $1$ 이고[^5], Liouville 수의 집합은 차원이 $0$ 이다.

## 동시 근사

Dirichlet 근사 정리(Dirichlet's approximation theorem)는 실수 $\alpha_1,\dots,\alpha_n$ 과 양의 정수 $Q$ 에 대해 $1 \le q \le Q^n$ 이면서 모든 $i$ 에서 $\vert q\alpha_i - p_i\vert \lt 1/Q$ 인 정수 $q, p_1,\dots,p_n$ 이 있다는 정리다[^6]. 증명은 [비둘기집 원리](pigeonhole-principle.md)를 $n$ 차원 격자칸에 적용하는 것이다.

한 변수일 때의 지수 $2$ 가 여기서는 $1 + 1/n$ 으로 바뀐다. Roth 정리의 다차원 확장인 [Schmidt 부분공간 정리](schmidt-subspace-theorem.md)는 대수적 수에 대해 이 지수보다 좋은 근사가 특정 부분공간 안에서만 일어남을 증명한다.

# 활용

- [초월수](transcendental-numbers.md)의 첫 예는 Liouville 부등식으로 1844 년에 만들어졌고, $e$ 의 초월성 증명(1873)보다 앞선다.
- [Thue 방정식](thue-equation.md) $F(x,y) = m$ 의 정수해가 유한 개임을 증명한다. $F$ 가 차수 $3$ 이상인 기약 이진형식이면 큰 해 $(x,y)$ 의 $x/y$ 는 $F(t,1)$ 의 근 가운데 하나를 오차 $O(\vert y\vert^{-d})$ 로 근사하고, Thue 의 지수 $d/2+1$ 이 $d$ 보다 작으므로 그런 해가 유한 개다.
- 원의 미분동형사상을 회전 $x \mapsto x + \alpha$ 로 매끄럽게 바꾸는 좌표 변환이 있는지가 $\alpha$ 의 근사 지수에 따라 정해진다. 변환을 [Fourier 급수](fourier-series.md)로 풀면 계수의 분모에 $e^{2\pi in\alpha}-1$ 이 나타나고, $\alpha$ 가 유리수로 너무 잘 근사되면 이 분모가 작아져 급수가 발산한다. [Siegel 선형화 정리](siegel-linearization.md)와 [Kolmogorov–Arnold–Moser 정리](kam-theorem.md)가 이 조건을 사용한다.

[^1]: J. Liouville, "Sur des classes très étendues de quantités dont la valeur n'est ni algébrique, ni même réductible à des irrationnelles algébriques", *Journal de Mathématiques Pures et Appliquées* 16 (1851), 133–142.

[^2]: K. F. Roth, "Rational approximations to algebraic numbers", *Mathematika* 2 (1955), 1–20.

[^3]: E. Bombieri and W. Gubler, *Heights in Diophantine Geometry*, Cambridge University Press (2006), Ch. 6. Roth 정리의 증명이 예외의 크기에 대한 상한을 주지 않는다는 점과 그 이유를 설명한다.

[^4]: A. Khintchine, "Einige Sätze über Kettenbrüche, mit Anwendungen auf die Theorie der Diophantischen Approximationen", *Mathematische Annalen* 92 (1924), 115–125.

[^5]: V. Jarník, "Zur metrischen Theorie der diophantischen Approximationen", *Prace Matematyczno-Fizyczne* 36 (1929), 91–106. 나쁘게 근사되는 수의 집합이 Hausdorff 차원 1 임을 보인다.

[^6]: W. M. Schmidt, *Diophantine Approximation*, Lecture Notes in Mathematics 785, Springer (1980), Ch. II. 동시 근사의 Dirichlet 정리와 부분공간 정리가 이 책의 주제다.

# 연관 문서

## 선수지식

- [연분수](continued-fractions.md)

## 더 알아보기

### 수의 근사

- [Markov 수](markov-numbers.md)
- [Roth 정리](roth-theorem.md)
- [초월수](transcendental-numbers.md)
- [외로운 주자 추측](lonely-runner-conjecture.md)

### 동역학

- [Kolmogorov–Arnold–Moser 정리](kam-theorem.md)
- [Siegel 선형화 정리](siegel-linearization.md)

#number_theory #analysis #measure_theory
