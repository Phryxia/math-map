# Chebyshev 부등식

# 개요

**Chebyshev 부등식(Chebyshev's inequality)** 은 확률변수가 평균에서 표준편차의 $k$ 배 이상 떨어질 확률이 $1/k^2$ 이하라는 부등식이다. 공장에서 만든 나사의 길이 평균이 $50$ mm 이고 표준편차가 $0.1$ mm 일 때, 분포의 모양을 모르더라도 길이가 $49.7$ mm 와 $50.3$ mm 사이를 벗어나는 나사는 전체의 $1/9$ 이하다. 평균과 분산 두 수만으로 평균에서 멀리 떨어질 확률의 상한을 이 부등식이 준다.

# 직관

나사의 길이를 $X$ 라 하면 $(X-50)^2$ 은 음이 아니고 평균이 분산 $0.01$ 이다. 길이가 $50$ 에서 $0.3$ 이상 벗어나는 것은 $(X-50)^2\ge 0.09$ 와 같다.

음이 아닌 양 $(X-50)^2$ 에 [Markov 부등식](markov-inequality.md)을 쓰면 이 확률은 $0.01/0.09=1/9$ 이하다. 평균에서의 거리를 제곱해 음이 아닌 양으로 만든 것이 Markov 부등식에 없던 양쪽 꼬리를 한꺼번에 다루게 한다.

# 정의

분산이 유한한 확률변수 $X$ 의 평균을 $\mu$, 분산을 $\sigma^2$ 이라 한다. $t\gt 0$ 에 대해 다음이 성립한다. 이 부등식을 **Chebyshev 부등식** 이라 한다.

$$
P(\vert X-\mu\vert\ge t)\le\frac{\sigma^2}{t^2}
$$

$t=k\sigma$ 로 두면 $P(\vert X-\mu\vert\ge k\sigma)\le 1/k^2$ 이다. 직관 절은 $\mu=50$, $\sigma=0.1$, $k=3$ 인 경우다.

# 성질

## 증명

$\lbrace\vert X-\mu\vert\ge t\rbrace=\lbrace(X-\mu)^2\ge t^2\rbrace$ 이고 $E\lbrack(X-\mu)^2\rbrack=\sigma^2$ 이므로, Markov 부등식에서 바로 나온다.

## 등호

$k\ge 1$ 에서 $X$ 가 $\mu-k\sigma$ 와 $\mu+k\sigma$ 에 각각 확률 $1/(2k^2)$, $\mu$ 에 확률 $1-1/k^2$ 을 주면 분산이 $\sigma^2$ 이고 등호가 성립한다. 그래서 평균과 분산만 알 때는 이보다 좋은 상한이 없다.

## 한쪽 꼬리

한쪽 꼬리만 볼 때는 $P(X-\mu\ge t)\le\sigma^2/(\sigma^2+t^2)$ 로 더 좋아진다. 이것이 [Cantelli 부등식](cantelli-inequality.md)이다.

## 표본평균

독립이고 분산이 $\sigma^2$ 인 $X\_1,\dots,X\_n$ 의 표본평균 $\bar X\_n$ 은 분산이 $\sigma^2/n$ 이다. Chebyshev 부등식에서 다음이 나온다.

$$
P(\vert\bar X\_n-\mu\vert\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}
$$

$n\to\infty$ 이면 우변이 $0$ 으로 가므로 약한 [큰 수의 법칙](law-of-large-numbers.md)이 증명된다. 오차 $\varepsilon$ 을 확률 $1-\delta$ 로 보장하는 표본 수는 $n\ge\sigma^2/(\delta\varepsilon^2)$ 이면 충분하다.

# 활용

- 큰 수의 법칙. 분산이 유한한 경우의 약한 큰 수의 법칙을 위의 표본평균 식으로 증명한다.
- 표본 수의 결정. 분포를 모를 때 원하는 정확도에 필요한 표본 수의 보수적인 상한을 준다. [집중부등식](concentration-inequalities.md)은 분포에 조건을 더해 $1/\delta$ 를 $\log(1/\delta)$ 로 줄인다.
- 둘째 적률 방법. 음이 아닌 정수값 $X$ 에서 $P(X=0)\le\mathrm{Var}(X)/E\lbrack X\rbrack^2$ 이므로, 분산이 평균의 제곱보다 충분히 작으면 $X\gt 0$ 일 확률이 $1$ 에 가깝다. [확률적 방법](probabilistic-method.md)에서 무작위 그래프의 부분구조가 나타나는 문턱을 이것으로 증명한다.

# 연관 문서

## 선수지식

- [Markov 부등식](markov-inequality.md)

## 더 알아보기

- [Gauss 부등식](gauss-inequality.md)

#probability #statistics #combinatorics
