# 기대효용

# 개요

**기대효용(expected utility)** 은 결과가 확률로 정해지는 선택지를, 결과마다 정한 수 $u$ 의 기댓값으로 비교하는 방법이다. 확실한 $50$ 만 원과, 동전을 던져 앞면이면 $100$ 만 원 뒷면이면 $0$ 원을 받는 내기는 금액의 기댓값이 같다. 그래도 많은 사람이 확실한 쪽을 고른다. 기대효용은 금액 대신 $u$(금액)의 기댓값을 비교해 이 선택을 설명하고, $u$ 의 휜 정도로 위험을 얼마나 싫어하는지를 잰다.

# 직관

$u(w)=\sqrt w$ 인 사람을 본다. 동전 내기의 $u$ 의 기댓값은 $\tfrac12\sqrt{100}+\tfrac12\sqrt 0=5$ 이고, 확실한 $50$ 의 $u$ 는 $\sqrt{50}\approx 7.07$ 이다. 이 사람은 확실한 $50$ 을 고른다.

이 사람에게 내기와 같은 값의 확실한 금액은 $\sqrt x=5$ 인 $x=25$ 다. 내기의 금액 기댓값 $50$ 과의 차 $25$ 는, 이 사람이 위험을 없애려고 포기할 수 있는 금액이다.

$u$ 가 위로 볼록하게 휘어 있으면 [Jensen 부등식](jensen-inequality.md)에 의해 $u$ 의 기댓값이 기댓값의 $u$ 보다 작다. 그래서 휜 정도가 클수록 이 차가 커진다.

# 정의

## 복권과 선호

결과의 유한집합 $X$ 위의 확률분포를 **복권(lottery)** 이라 하고, 그 집합을 $\mathcal L$ 이라 쓴다. 복권 $p,q$ 와 $\alpha\in\lbrack 0,1\rbrack$ 에 대해 $\alpha p+(1-\alpha)q$ 는 확률 $\alpha$ 로 $p$, 확률 $1-\alpha$ 로 $q$ 를 뽑는 복권이다. 선호는 $\mathcal L$ 위의 관계 $\succeq$ 이고, $p\succeq q$ 는 $p$ 를 $q$ 보다 싫어하지 않는다는 뜻이다.

## 기대효용 표현

함수 $u:X\to\mathbb R$ 가 있어 모든 복권 $p,q$ 에 대해 다음이 성립하면 $\succeq$ 가 **기대효용 표현(expected utility representation)** 을 갖는다고 하고, $u$ 를 **von Neumann–Morgenstern 효용함수(von Neumann–Morgenstern utility function)** 라 한다.

$$
p\succeq q\iff\sum_{x\in X}p(x)u(x)\ge\sum_{x\in X}q(x)u(x)
$$

## 위험 회피와 확실성 등가

결과가 금액이고 $u$ 가 증가함수일 때, 복권 $p$ 의 **확실성 등가(certainty equivalent)** 는 $u(c(p))=E_p\lbrack u\rbrack$ 인 금액 $c(p)$ 다. 금액의 기댓값과의 차 $\pi(p)=E_p\lbrack x\rbrack-c(p)$ 를 **위험 프리미엄(risk premium)** 이라 한다. 모든 복권에서 $\pi(p)\ge 0$ 이면 **위험 회피(risk averse)** 라 한다. 직관 절의 내기에서 $c=25$, $\pi=25$ 다.

## Arrow–Pratt 계수

$u$ 가 두 번 미분가능하고 $u'\gt 0$ 일 때 다음을 **Arrow–Pratt 절대 위험 회피 계수(Arrow–Pratt coefficient of absolute risk aversion)** 라 한다.

$$
A(w)=-\frac{u''(w)}{u'(w)}
$$

$u(w)=\sqrt w$ 이면 $A(w)=1/(2w)$ 이고, $u(w)=-e^{-aw}$ 이면 $A(w)=a$ 로 일정하다.

# 성질

## von Neumann–Morgenstern 정리

정리(von Neumann–Morgenstern)[^1]. $\mathcal L$ 위의 선호 $\succeq$ 가 기대효용 표현을 갖는 것은 다음 공리들을 만족하는 것과 동치다.

- 완비성(completeness)과 추이성(transitivity). 모든 두 복권이 비교되고, 비교가 추이적이다.
- 연속성(continuity). $p\succeq q\succeq r$ 이면 $q$ 와 무차별한 $\alpha p+(1-\alpha)r$ 이 있다.
- 독립성(independence). $p\succeq q$ 인 것과 모든 $r$ 과 $\alpha\in(0,1\rbrack$ 에 대해 $\alpha p+(1-\alpha)r\succeq\alpha q+(1-\alpha)r$ 인 것은 동치다.

표현하는 $u$ 는 양의 상수배와 상수 더하기를 빼면 하나로 정해진다.

증명의 요지. 가장 좋은 결과 $\bar x$ 와 가장 나쁜 결과 $\underline x$ 를 잡고, 결과 $x$ 와 무차별한 $\alpha\bar x+(1-\alpha)\underline x$ 의 $\alpha$ 를 $u(x)$ 로 정한다. 연속성이 $\alpha$ 의 존재를 주고, 독립성을 되풀이해 쓰면 복권의 $u$ 의 기댓값이 같은 꼴의 $\alpha$ 가 된다.

## 위험 회피와 오목성

정리. $u$ 가 증가함수일 때 위험 회피인 것과 $u$ 가 오목인 것은 동치다.

오목이면 Jensen 부등식으로 $u(E\lbrack x\rbrack)\ge E\lbrack u(x)\rbrack=u(c)$ 이고 $u$ 가 증가하므로 $c\le E\lbrack x\rbrack$ 다. 반대로 두 점의 동전 내기에서 $\pi\ge 0$ 이면 그 두 점 사이에서 $u$ 의 그래프가 현보다 위에 있다.

## Pratt 정리

정리(Pratt)[^2]. 증가하는 두 효용함수 $u_1,u_2$ 에 대해 다음은 동치다.

1. 모든 $w$ 에서 $A_1(w)\ge A_2(w)$ 다.
2. 증가하는 오목함수 $g$ 가 있어 $u_1=g\circ u_2$ 다.
3. 모든 복권에서 $u_1$ 의 위험 프리미엄이 $u_2$ 의 것 이상이다.

## 작은 위험

재산 $w$ 에 평균 $0$, 분산 $\sigma^2$ 인 작은 위험이 더해지면 위험 프리미엄은 근사적으로 다음과 같다[^2][^3].

$$
\pi\approx\frac{\sigma^2}{2}A(w)
$$

$u(w)=\sqrt w$ 에서 재산 $100$ 에 $\pm 10$ 의 동전 내기를 더하면 근사값은 $\tfrac{100}{2}\cdot\tfrac{1}{200}=0.25$ 이다. 정확한 값은 $100-\left(\tfrac{\sqrt{110}+\sqrt{90}}{2}\right)^2\approx 0.25$ 다.

## Allais 역설

다음 네 복권에서 단위는 억 원이다[^4].

| 복권 | 내용                                   |
| ---- | -------------------------------------- |
| A    | 확실히 1                               |
| B    | 0.10 확률로 5, 0.89 확률로 1, 0.01 확률로 0 |
| C    | 0.11 확률로 1, 0.89 확률로 0           |
| D    | 0.10 확률로 5, 0.90 확률로 0           |

많은 사람이 A 를 B 보다, D 를 C 보다 좋아한다. 기대효용 표현이 있으면 A 가 B 보다 좋다는 것은 $0.11u(1)\gt 0.10u(5)+0.01u(0)$ 이고, D 가 C 보다 좋다는 것은 그 반대 부등식이다. C 와 D 는 A 와 B 에서 확률 $0.89$ 로 $1$ 을 받는 부분을 확률 $0.89$ 로 $0$ 을 받는 것으로 바꾼 것뿐이므로, 이 선택은 독립성 공리를 어긴다.

# 활용

- [도덕적 해이](moral-hazard.md). 대리인의 오목한 효용함수가 결과에 따른 임금의 위험 비용을 정하고, 차선 계약의 기대 임금이 최선보다 커진다.
- 보험과 자산 선택. 위험 프리미엄이 보험료의 상한이고, Arrow–Pratt 계수가 위험 자산에 넣는 몫을 정한다. 지수 효용에서 계수가 일정하면 넣는 금액이 재산과 무관하다.
- [Kelly 기준](kelly-criterion.md). 로그 효용 $u(w)=\ln w$ 의 기댓값을 매번 최대로 하는 내기 비율이 Kelly 비율이다.
- 게임 이론. 혼합전략과 [Bayes 게임](bayesian-games.md)의 이득은 von Neumann–Morgenstern 효용이고, 이득의 기댓값으로 균형을 정하는 근거가 이 정리다.

[^1]: J. von Neumann, O. Morgenstern, *Theory of Games and Economic Behavior*, 2nd ed., Princeton University Press (1947), 부록
[^2]: J. W. Pratt, "Risk aversion in the small and in the large", Econometrica 32 (1964), 122–136, https://doi.org/10.2307/1913738
[^3]: K. J. Arrow, *Aspects of the Theory of Risk-Bearing*, Yrjö Jahnsson Lectures, Helsinki (1965)
[^4]: M. Allais, "Le comportement de l'homme rationnel devant le risque: critique des postulats et axiomes de l'école américaine", Econometrica 21 (1953), 503–546, https://doi.org/10.2307/1907921

# 연관 문서

## 선수지식

- [Jensen 부등식](jensen-inequality.md)

## 더 알아보기

- [도덕적 해이](moral-hazard.md)
- [확률 지배](stochastic-dominance.md)
- [전망 이론](prospect-theory.md)
- [주관적 기대효용](subjective-expected-utility.md)
- [모호성 회피](ambiguity-aversion.md)

#optimization #probability
