# Radon–Nikodym 정리

# 개요

**Radon–Nikodym 정리(Radon–Nikodym theorem)** 는 한 [측도](measure.md)를 다른 측도에 대한 밀도 함수의 적분으로 쓸 수 있는 조건을 주는 정리다. $\lbrack 0,1\rbrack$ 에서 집합 $B$ 에 들 확률이 $B$ 위에서 $2x$ 를 적분한 값인 [확률변수](random-variables.md) $X$ 는 밀도 $2x$ 를 갖는다. 항상 $0$ 인 확률변수는 길이가 $0$ 인 집합 $\lbrace 0\rbrace$ 에 확률 $1$ 을 주므로 길이에 대한 밀도가 없다. 이 정리는 길이가 $0$ 인 집합에 확률 $0$ 을 주는 분포에는 언제나 밀도가 존재함을 보여, 밀도가 있는 경우와 없는 경우를 가른다.

# 직관

$\lbrack 0,1\rbrack$ 에서 밀도 $2x$ 를 갖는 확률변수 $X$ 는, 어느 집합의 확률이든 그 집합 위에서 $2x$ 를 적분하면 나온다. 항상 $0$ 인 확률변수의 분포는 $\lbrace 0\rbrace$ 에 확률 $1$ 을 준다. 길이가 $0$ 인 집합 위의 적분은 함수가 무엇이든 $0$ 이므로, $\lbrace 0\rbrace$ 위의 적분이 $1$ 인 함수 $f$ 는 없다. 이 분포에는 Lebesgue 측도에 대한 밀도가 없다.

밀도 $f$ 가 있으면 $\mu(B)=0$ 인 모든 $B$ 에서 $\nu(B)$ 는 $B$ 위의 $f$ 의 적분이라 $0$ 이고, 앞의 예에서는 $\lbrace 0\rbrace$ 이 이 조건을 깼다. 정리에 따르면 거꾸로 이 조건만 지키면 밀도가 있다. 점에 확률을 모으지 않아도 밀도가 없을 수 있고, 길이 $0$ 인 [Cantor 집합](cantor-set.md) 위에 실린 측도가 그 예다. 임의의 측도를 밀도가 있는 부분과 없는 부분으로 나누는 것이 Lebesgue 분해 정리(Lebesgue decomposition theorem)다.

# 정의

## 절대연속

같은 가측 공간 위의 측도 $\mu$ 와 $\nu$ 에 대해 $\mu(E) = 0$ 이면 항상 $\nu(E) = 0$ 일 때 $\nu$ 가 $\mu$ 에 대해 **절대연속(absolutely continuous)** 이라 하고, 다음 기호로 쓴다.

$$
\nu\ll\mu
$$

$\nu$ 가 유한하면 이 조건은 다음 조건과 동치다. 임의의 $\varepsilon \gt 0$ 에 대해, $\mu(E) \lt\delta$ 이면 $\nu(E) \lt\varepsilon$ 인 $\delta \gt 0$ 이 존재한다. 절대연속이라는 이름이 이 형태에서 왔다.

직관 절의 밀도 $2x$ 를 갖는 분포는 길이가 $0$ 인 $B$ 에서 적분이 $0$ 이므로 Lebesgue 측도 $\lambda$ 에 대해 절대연속이다. 항상 $0$ 인 확률변수의 분포 $\delta_0$ 은 $\lambda(\lbrace 0\rbrace)=0$ 이지만 $\delta_0(\lbrace 0\rbrace)=1$ 이므로 절대연속이 아니다.

## Radon–Nikodym 도함수

Radon–Nikodym 정리는 이렇다. $\mu$ 와 $\nu$ 가 $\sigma$ -유한($\sigma$-finite)이고 $\nu \ll \mu$ 이면 음이 아닌 [가측함수](measurable-functions.md) $f$ 가 존재해, 모든 가측집합 $E$ 에서 다음 등식이 성립한다.

$$
\nu(E)=\int_E f\thinspace d\mu
$$

$f$ 는 $\mu$ 거의 모든 곳에서 유일하며 **Radon–Nikodym 도함수(Radon–Nikodym derivative)** 라 하고, 다음 기호로 쓴다.

$$
f=\frac{d\nu}{d\mu}
$$

직관 절의 분포에서는 $dP_X/d\lambda=2x$ 다.

$\sigma$ -유한성은 뺄 수 없다. $\mathbb R$ 의 Borel 집합에 $\mu$ 를 셈측도(counting measure)로, $\nu$ 를 Lebesgue 측도로 두면 $\nu \ll \mu$ 이지만 셈측도가 $\sigma$ -유한이 아니어서 밀도가 존재하지 않는다.

# 성질

## 필요조건과 충분조건

$\mu(E) = 0$ 이면 $E$ 위의 적분이 $0$ 이므로 $\nu(E) = 0$ 이다. 정리는 $\sigma$ -유한성 아래에서 이 조건이 충분하다고 말한다.

표준 증명은 함수족의 상한을 취한다. 이 함수족은 모든 가측집합 $E$ 에서 $E$ 위의 적분이 $\nu(E)$ 이하인 음이 아닌 함수 $g$ 들의 모임이다. [단조수렴 정리](monotone-convergence.md)로 그 상한이 밀도임을 보인다. [Hilbert 공간](hilbert-spaces.md)의 사영을 쓰는 von Neumann 의 증명은 조건부 기댓값이 사영이라는 관점으로 이어진다.

## 도함수의 연산 규칙

Radon–Nikodym 도함수는 다음 두 규칙을 만족한다.

$$
\begin{gathered}
\frac{d(\nu_1+\nu_2)}{d\mu}=\frac{d\nu_1}{d\mu}+\frac{d\nu_2}{d\mu}\cr
\frac{d\nu}{d\lambda}=\frac{d\nu}{d\mu}\cdot\frac{d\mu}{d\lambda}
\end{gathered}
$$

두 번째가 연쇄법칙(chain rule)이고 $\nu \ll \mu \ll \lambda$ 일 때 거의 모든 곳에서 성립한다. $\nu \ll \mu$ 이고 $\mu \ll \nu$ 이면 두 측도가 동치(equivalent)이고 다음 등식이 성립한다.

$$
\frac{d\mu}{d\nu}=\left(\frac{d\nu}{d\mu}\right)^{-1}
$$

적분 공식도 도함수처럼 작동한다. 음이 아닌 가측함수 $g$ 에 대해 다음 등식이 성립하고, 이 식으로 측도를 바꾸어 적분을 계산한다.

$$
\int g\thinspace d\nu=\int g\thinspace\frac{d\nu}{d\mu}\thinspace d\mu
$$

밀도를 곱해 $\mu$ 로 적분한 결과가 $\nu$ 로 적분한 것과 같다. 이 등식이 중요도 표본추출(importance sampling)과 우도비 검정(likelihood ratio test)의 계산 근거다.

## Lebesgue 분해

$\sigma$ -유한 측도 $\nu$ 는 $\nu_{ac}\ll\mu$ 와 $\nu_s\perp\mu$ 를 만족하는 두 측도의 합으로 유일하게 분해된다.

$$
\nu=\nu_{ac}+\nu_s
$$

$\nu_s \perp \mu$ 는 두 측도가 서로소인 집합 위에 실려 있다는 뜻이다. [실수](real-numbers.md) 위의 확률분포를 연속, 이산, 특이연속(singular continuous) 부분으로 나누는 분류가 이 정리의 특수한 경우다.

## 조건부 기댓값과 견주기

부분 $\sigma$ -대수 $\mathcal G \subseteq \mathcal F$ 를 생각하자. $\mathcal G$ 위의 측도 $A \mapsto \int_A X \thinspace dP$ 를 $P$ 를 $\mathcal G$ 로 제한한 측도로 미분한 Radon–Nikodym 도함수가 [조건부 기댓값](conditional-expectation.md) $E\lbrack X \mid \mathcal G\rbrack$ 다. 조건부 기댓값의 존재와 거의 확실한 유일성이 이 정리에서 나온다.

이 정의에서 조건부 기댓값은 특정 값을 관측한 뒤의 평균이 아니라 주어진 정보로 가측이면서 적분이 일치하는 함수다. 조건이 확률 $0$ 인 사건이어도 정의가 성립한다.

# 활용

## 확률밀도의 정의

확률분포가 Lebesgue 측도에 대해 절대연속이면 밀도함수가 존재하고 셈측도에 대해 절대연속이면 확률질량함수(probability mass function)가 존재한다. 하나의 정리가 이산분포와 연속분포를 함께 다룬다.

모형을 밀도로 적는 것은 기준측도(reference measure)를 고정하는 일이다. 기준측도를 바꾸면 밀도의 형태가 달라지고 [지수족](exponential-families.md)의 표현도 기준측도에 의존한다.

## 측도변환

확률측도 $Q$ 가 $P$ 에 대해 절대연속이면 $dQ/dP$ 가 [우도비](change-of-measure.md)이고 다음 등식이 성립한다.

$$
\mathbb E_Q\lbrack X\rbrack=\mathbb E_P\negthinspace\left\lbrack X\frac{dQ}{dP}\right\rbrack
$$

중요도 표본추출, 우도비 검정, 위험중립 가격결정(risk-neutral pricing), [확률미분방정식](stochastic-differential-equations.md)의 [Girsanov 정리](girsanov.md)가 이 항등식을 쓴다. 두 측도가 절대연속이 아니면 변환을 정의할 수 없다.

## 미분과 견주기

$\mathbb R^n$ 에서 $\nu \ll \lambda$ 일 때, 도함수는 작은 공 위에서 잰 비율의 극한으로 거의 모든 점에서 되살릴 수 있다.

$$
\frac{d\nu}{d\lambda}(x)=\lim_{r\to0}\frac{\nu(B(x,r))}{\lambda(B(x,r))}
$$

이것이 [Lebesgue 미분정리](lebesgue-differentiation.md)의 결과이고, Radon–Nikodym 도함수는 국소적인 밀도다. [미적분학의 기본 정리](fundamental-calculus.md)를 측도로 넓힌 꼴이다[^1].

[^1]: Terence Tao, *245B Notes 1: Signed measures and the Radon–Nikodym–Lebesgue theorem*. 절대연속, Radon–Nikodym 도함수와 Lebesgue 분해. https://terrytao.wordpress.com/2009/01/04/245b-notes-1-signed-measures-and-the-radon-nikodym-lebesgue-theorem/

# 연관 문서

## 선수지식

- [측도](measure.md)
- [Lebesgue 적분](lebesgue-integral.md)
- [측도론 개관](measure-theory-overview.md)

## 더 알아보기

- [확률밀도](probability-density.md)
- [측도변환](change-of-measure.md)
- [조건부 기댓값](conditional-expectation.md)
- [전변동거리](total-variation-distance.md)
- [Le Cam 인접성](contiguity.md)

#measure_theory #probability #statistics #theorem
