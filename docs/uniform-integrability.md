# 균등적분가능성

# 개요

**균등적분가능성(uniform integrability, UI)** 은 함수들의 모임에서 함숫값이 큰 곳이 차지하는 적분이 모든 함수에 대해 한꺼번에 작아지는 성질이다. $\lbrack 0,1\rbrack$ 위에서 폭이 $1/n$ 이고 높이가 $n$ 인 직사각형 모양의 함수는 점마다 $0$ 으로 가지만 적분은 늘 $1$ 이어서, 극한의 적분과 적분의 극한이 어긋난다. 함수열의 극한과 적분을 바꿔도 되는지는 함수열이 이 성질을 만족하는지로 판정한다.

# 직관

점별 극한이 0 인데 [Lebesgue 적분](lebesgue-integral.md)값이 남는 방식은 둘이다.

- 높이 방향. 함숫값이 큰 영역에 질량이 몰린다. $\lbrack 0,1\rbrack$ 위에서 $f_n=n$ 을 $\lbrack 0,1/n\rbrack$ 에 올린 함수열은 각 적분이 1 이고 점별로는 0 으로 간다.
- 넓이 방향. 무한 측도 공간에서 질량이 멀리 밀려난다. 실직선 위의 $f_n=1/n$ 을 $\lbrack 0,n\rbrack$ 에 올린 함수열이 그렇다.

[단조 수렴 정리](monotone-convergence.md)는 단조성으로, [지배 수렴 정리](dominated-convergence.md)는 적분가능한 지배함수 하나로 첫째 방향을 막는다. 균등적분가능성은 첫째를 막는 조건으로, 함숫값이 큰 곳의 적분 기여가 족 전체에 대해 균등하게 작다는 뜻이다. 유한 측도 공간에서는 둘째 방향이 없으므로 UI 로 충분하고, 무한 측도 공간에서는 꼬리를 통제하는 조임(tightness)이 더 필요하다.

# 정의

이하 $(X,\mathcal F,\mu)$ 는 [측도](measure.md)공간, 함수는 모두 [실수](real-numbers.md)값 [가측함수](measurable-functions.md)다. 함수족을 $H$ 로 쓴다.

## 균등적분가능성

함수족 $H$ 가 **균등적분가능(uniformly integrable)** 하다는 것은 다음 등식을 뜻한다.

$$
\lim_{M\to\infty}\sup_{f\in H}\int_{\lbrace\lvert f\rvert\gt M\rbrace}\lvert f\rvert\thinspace d\mu=0
$$

곧 임의의 양수 $\varepsilon$ 에 대해 어떤 $M$ 이 존재하여, $H$ 의 모든 $f$ 가 다음 부등식을 만족한다.

$$
\int_{\lbrace\lvert f\rvert\gt M\rbrace}\lvert f\rvert\thinspace d\mu\lt\varepsilon
$$

$M$ 을 $f$ 와 무관하게 잡을 수 있다는 것이 "균등"의 뜻이다.

적분가능한 함수 하나에 대해 지배 수렴 정리가 위 극한을 주므로 유한족은 항상 UI 다. 무한족에서만 조건이 문제가 된다.

직관 절의 $f_n$, 곧 $\lbrack 0,1/n\rbrack$ 위에서 $n$ 인 함수는 $n\gt M$ 이면 $f_n\gt M$ 인 곳의 적분이 $1$ 이다. 그래서 상한이 $M$ 에 상관없이 $1$ 이고 UI 가 아니다. 높이를 낮춰 $\lbrack 0,1/n\rbrack$ 위에서 $\sqrt n$ 인 함수 $g_n$ 은 $\sqrt n\gt M$ 일 때만 절단 적분이 $1/\sqrt n\lt 1/M$ 이므로 상한이 $1/M$ 이하이고 UI 다.

## 유한 측도에서 성립하는 동치 조건

$\mu(X)$ 가 유한할 때, $H$ 가 UI 인 것은 아래 두 조건이 동시에 성립하는 것과 동치다.

첫째 조건은 $L^1$ 유계(L¹-bounded)다. 다음 상한이 유한하다.

$$
\sup_{f\in H}\int_X\lvert f\rvert\thinspace d\mu\lt\infty
$$

둘째 조건은 균등절대연속(uniform absolute continuity)이다. 임의의 양수 $\varepsilon$ 에 대해 어떤 양수 $\delta$ 가 존재하여, $\mu(A)\lt\delta$ 인 가측집합 $A$ 와 $H$ 의 모든 $f$ 가 다음 부등식을 만족한다.

$$
\int_A\lvert f\rvert\thinspace d\mu\lt\varepsilon
$$

두 번째 조건은 [Radon–Nikodym 정리](radon-nikodym.md)에서 밀도의 적분이 정의하는 측도가 원래 측도에 절대연속이라는 사실의 균등판이다. 무한 측도 공간에서는 두 조건이 UI 를 함의하지 않고, 위의 $1/n$ 예가 반례다.

## de la Vallée-Poussin 판정

de la Vallée-Poussin 판정(de la Vallée-Poussin criterion)에 따르면 $H$ 가 $L^1$ 유계일 때, $H$ 가 UI 인 것은 다음 두 조건을 만족하는 함수 $G:\lbrack 0,\infty)\to\lbrack 0,\infty)$ 가 존재하는 것과 동치다.

$$
\begin{gathered}
\lim_{t\to\infty}\frac{G(t)}{t}=\infty \cr
\sup_{f\in H}\int_X G(\lvert f\rvert)\thinspace d\mu\lt\infty
\end{gathered}
$$

$G$ 는 증가 [볼록함수](convexity.md)로 잡을 수 있고, 초선형(superlinear) 증가함수에 대한 유계성이 UI 와 같다. 흔한 선택은 $G(t)=t^p$ ($p\gt 1$ ) 이고 이때 판정이 $L^p$ 유계성이 된다. $G(t)=t\log(1+t)$ 도 쓴다.

## 확률론의 표현

확률공간에서 확률변수족 $H$ 의 UI 는 절단(truncation)으로 다음 등식처럼 쓰는 편이 편하다.

$$
\lim_{M\to\infty}\sup_{Z\in H}\mathbb E\bigl\lbrack\lvert Z\rvert\thinspace\mathbf 1\lbrace\lvert Z\rvert\gt M\rbrace\bigr\rbrack=0
$$

[확률변수](random-variables.md)의 기댓값에서 큰 값 쪽만 잘라 낸 부분이 족 전체에서 균등하게 0 으로 간다는 조건이다.

# 성질

## 충분조건들

아래 족은 모두 UI 다. 증명은 모두 [Markov 부등식](concentration-inequalities.md)과 절단 기댓값의 직접 평가다.

지배함수가 있는 족. 모든 $f$ 가 $\lvert f\rvert\le g$ 를 만족하고 $g$ 가 적분가능하면, 절단 적분이 $g$ 의 꼬리 적분 이하다. 따라서 지배 수렴 정리의 가정은 UI 를 준다.

$p\gt 1$ 에서 $L^p$ 유계인 족. [Hölder 부등식](holder-inequality.md)으로 다음 부등식을 얻는다.

$$
\int_{\lbrace\lvert f\rvert\gt M\rbrace}\lvert f\rvert\thinspace d\mu\le\Bigl(\int\lvert f\rvert^p\thinspace d\mu\Bigr)^{1/p}\mu(\lvert f\rvert\gt M)^{1-1/p}
$$

[Markov 부등식](markov-inequality.md)이 $\mu(\lvert f\rvert\gt M)\le C/M$ 을 주므로 $M$ 을 키우면 우변이 균등하게 0 으로 간다. $p=1$ 유계만으로는 UI 가 아니다. 위의 높이 방향 예가 $L^1$ 유계이면서 UI 가 아니다.

[조건부 기댓값](conditional-expectation.md)족. 적분가능한 $Z$ 를 고정하고 $\mathcal F$ 의 부분 $\sigma$ 대수 $\mathcal G$ 를 모두 훑어, 조건부 기댓값 $\mathbb E\lbrack Z\mid\mathcal G\rbrack$ 을 모은 족은 UI 다. [Jensen 부등식](jensen-inequality.md)으로 절단 기댓값을 $Z$ 의 절단 기댓값으로 위에서 누르면 이 사실을 얻을 수 있다. 조건부 기댓값이 정의하는 martingale 이론의 기본 사실이다.

유한합과 볼록결합. UI 족 두 개의 합, UI 족의 볼록포(convex hull), UI 족의 $L^1$ 폐포는 모두 UI 다.

## Vitali 수렴 정리

Vitali 수렴 정리(Vitali convergence theorem)에 따르면 유한 측도공간에서 아래 두 진술이 동치다.

1. $f_n$ 이 $L^1$ 에서 $f$ 로 수렴한다. 곧 $\lvert f_n-f\rvert$ 의 적분이 0 으로 간다.
2. $f_n$ 이 $f$ 로 측도 수렴(convergence in measure)하고, 족 $\lbrace f_n\rbrace$ 이 균등적분가능하다.

2 에서 1 을 끌어내는 증명은 절단 함수 $T_M(x)=\max(-M,\min(M,x))$ 를 쓰는 데서 시작한다. 삼각부등식으로 다음 부등식을 얻는다.

$$
\int\lvert f_n-f\rvert\le\int\lvert f_n-T_M(f_n)\rvert+\int\lvert T_M(f_n)-T_M(f)\rvert+\int\lvert T_M(f)-f\rvert
$$

첫째와 셋째 항은 UI 로 $M$ 을 크게 잡으면 $n$ 과 무관하게 작다(극한 $f$ 의 적분가능성은 [Fatou 보조정리](fatou-lemma.md)로 얻는다). 가운데 항은 피적분함수가 $2M$ 으로 유계이고 측도 수렴하므로, 유한 측도에서 유계 수렴 정리(bounded convergence theorem)로 0 으로 간다.

1 에서 2 를 끌어내는 증명은 $L^1$ 수렴이 측도 수렴을 준다는 데서 시작한다(Markov). UI 는 $f_n$ 을 $f$ 와 $f_n-f$ 로 쪼개어, $f$ 하나의 적분가능성에서 오는 UI 와 $L^1$ 로 작아지는 잔차를 합치면 된다.

무한 측도공간에서는 2 에 "꼬리의 균등 소멸" 조건을 더해야 한다. 임의의 $\varepsilon$ 에 대해 유한 측도 집합 $E$ 가 존재하여 $E$ 바깥의 적분이 균등하게 $\varepsilon$ 미만이라는 조건이다.

## 지배 수렴 정리와 견주기

지배 수렴 정리는 Vitali 정리의 따름정리다. 지배함수가 있으면 UI 이고, 유한 측도에서 거의 어디서나 수렴이 측도 수렴을 함의하므로 Vitali 가 $L^1$ 수렴을 준다. 역은 성립하지 않아 UI 이면서 적분가능한 지배함수를 갖지 않는 함수열이 있다.

$\lbrack 0,1\rbrack$ 위에서 $n\ge 2$ 마다 $\lbrack 0,1/n\rbrack$ 위에서 $n/\log n$ 이고 나머지에서 $0$ 인 함수를 $h_n$ 으로 둔다. $n/\log n\gt M$ 일 때 절단 적분이 $1/\log n$ 이고 $M\to\infty$ 에서 균등하게 $0$ 으로 가므로 UI 이고 $L^1$ 수렴한다. 모든 $h_n$ 이상인 가장 작은 함수 $\sup_n h_n$ 은 $0$ 근처에서 $1/(x\log(1/x))$ 규모이고 그 적분이 발산하므로, 적분가능한 지배함수가 없다. 직관 절의 $g_n$ 은 $\sup_n g_n$ 이 $1/\sqrt x$ 규모라 적분가능하므로 지배함수를 갖는다.

## Dunford–Pettis 정리

Dunford–Pettis 정리(Dunford–Pettis theorem)에 따르면 $L^1$ 부분집합이 약위상에서 상대적으로 콤팩트인 것과 그 집합이 UI 이고 무한 측도에서는 조여 있는 것이 동치다. UI 가 $L^1$ 에서 [콤팩트성](compactness.md)을 대신하며, 확률측도열의 조임과 Prokhorov 정리(Prokhorov's theorem)가 [상측도](pushforward-measure.md) 수준에서 하는 역할을 밀도 수준에서 한다.

## L¹ 유계와 UI 의 분리

$L^1$ 유계성과 UI 의 차이를 보이는 세 예다.

| 함수열 ($\lbrack 0,1\rbrack$ 위, Lebesgue 측도) | L¹ 노름 | 점별 극한 | UI? | L¹ 수렴? |
| --- | --- | --- | --- | --- |
| $\lbrack 0,1/n\rbrack$ 위에서 $n$ | 1 | 0 | 아니오 | 아니오 |
| $\lbrack 0,1/n\rbrack$ 위에서 $n^{1/2}$ | $n^{-1/2}$ | 0 | 예 | 예 |
| $\lbrack 0,1\rbrack$ 위에서 $1$ (상수열) | 1 | 1 | 예 | 예 |

# 활용

## martingale 수렴

[martingale](martingales.md) $M_n$ 이 $L^1$ 유계이면 거의 확실히 어떤 $M_\infty$ 로 수렴한다(Doob). $L^1$ 수렴과 기댓값 보존, 곧 $M_n$ 과 $M_\infty$ 의 기댓값이 같다는 성질은 따라오지 않고, 그 필요충분조건이 $\lbrace M_n\rbrace$ 의 균등적분가능성이다. 이때 martingale 은 다음 닫힌 형태를 가진다.

$$
M_n=\mathbb E\lbrack M_\infty\mid\mathcal F_n\rbrack
$$

그래서 UI martingale 은 적분가능한 확률변수 하나를 조건부 기댓값으로 펼친 것이다. 선택 정지 정리(optional stopping theorem)의 성립 여부도 정지시각까지의 족이 UI 인지로 판정할 수 있다.

## 통계와 극한정리

[큰 수의 법칙](law-of-large-numbers.md)의 $L^1$ 형태, 추정량의 평균제곱오차 수렴, [최대가능도 추정](maximum-likelihood.md)의 점근 정규성 증명에서 거의 확실한 수렴을 기댓값의 수렴으로 올리는 단계가 UI 다. 실무에서는 $L^{1+\delta}$ 유계, 곧 de la Vallée-Poussin 의 $G(t)=t^{1+\delta}$ 로 처리한다. [측도변환](change-of-measure.md)에서 우도비족의 UI 도 같은 방식으로 확인한다.

## 약수렴과 L¹ 의 쌍대

UI 는 $L^1$ 이 [반사적](banach-spaces.md)이지 않아 유계 집합이 약콤팩트하지 않다는 결함을 메우는 조건이다. 편미분방정식의 변분해법, 최적수송, 확률측도열의 극한 구성에서 극한이 여전히 밀도를 갖는다는 것을 보장한다[^1][^2].

[^1]: David Williams, *Probability with Martingales*, Cambridge University Press, 13장 (Uniform Integrability), https://www.cambridge.org/core/books/probability-with-martingales/B4CFCE0D08930FB46C6E93E775503863
[^2]: Gerald B. Folland, *Real Analysis: Modern Techniques and Their Applications*, Wiley, 6장 연습문제 (Vitali convergence theorem), https://www.wiley.com/en-us/Real+Analysis%3A+Modern+Techniques+and+Their+Applications%2C+2nd+Edition-p-9780471317166

# 연관 문서

## 선수지식

- [지배 수렴 정리](dominated-convergence.md)

## 더 알아보기

- [약수렴](weak-convergence.md)
- [Doob–Meyer 분해](doob-meyer-decomposition.md)

#measure_theory #probability
