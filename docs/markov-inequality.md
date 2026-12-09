# Markov 부등식

# 개요

**Markov 부등식(Markov's inequality)** 은 음이 아닌 양이 평균의 몇 배 이상이 될 확률이 그 배수의 역수 이하라는 부등식이다. 한 반 학생의 시험 점수 평균이 $20$ 점이면, 분포를 전혀 모르더라도 $80$ 점 이상인 학생이 전체의 $1/4$ 을 넘을 수 없다. 평균 하나만 알 때 큰 값이 나올 확률의 상한을 이 부등식이 주고, 분산이나 지수 적률을 아는 경우의 부등식은 모두 이 부등식을 다른 양에 적용해 얻는다.

# 직관

점수가 음이 아닌 학생 $n$ 명의 평균이 $20$ 점이면 점수의 합은 $20n$ 이다. $80$ 점 이상인 학생이 $m$ 명이면 그 학생들의 점수만 더해도 $80m$ 이상이고, 나머지 학생의 점수는 음이 아니므로 $80m\le 20n$ 이다. 따라서 $m/n\le 20/80=1/4$ 이다.

이 상한은 나머지 학생이 모두 $0$ 점이고 $80$ 점 이상인 학생이 모두 정확히 $80$ 점일 때 등호가 된다. 학생의 $1/4$ 이 $80$ 점, $3/4$ 이 $0$ 점이면 평균이 $20$ 이다.

# 정의

[확률변수](random-variables.md) $X\ge 0$ 와 $t\gt 0$ 에 대해 다음이 성립한다. 이 부등식을 **Markov 부등식** 이라 한다.

$$
P(X\ge t)\le\frac{E\lbrack X\rbrack}{t}
$$

직관 절은 학생을 고르게 하나 뽑은 점수를 $X$ 로 둔 경우이고 $E\lbrack X\rbrack=20$, $t=80$ 이다.

# 성질

## 증명

$X\ge t\thinspace\mathbf 1\lbrace X\ge t\rbrace$ 가 모든 표본점에서 성립한다. 양변의 기댓값을 취하면 $E\lbrack X\rbrack\ge t\thinspace P(X\ge t)$ 다. 직관 절의 $80m\le 20n$ 이 이 식이다.

## 등호

등호는 $X$ 가 거의 확실히 $0$ 또는 $t$ 의 값만 가질 때 성립한다. 그래서 평균만 알 때는 이보다 좋은 상한이 없다.

## 증가함수와의 합성

$\varphi$ 가 음이 아닌 증가함수이고 $\varphi(t)\gt 0$ 이면 $\lbrace X\ge t\rbrace\subset\lbrace\varphi(X)\ge\varphi(t)\rbrace$ 이므로 다음이 나온다.

$$
P(X\ge t)\le\frac{E\lbrack\varphi(X)\rbrack}{\varphi(t)}
$$

- $\varphi(x)=x^2$ 을 $\vert X-E\lbrack X\rbrack\vert$ 에 쓰면 [Chebyshev 부등식](chebyshev-inequality.md) $P(\vert X-E\lbrack X\rbrack\vert\ge t)\le\mathrm{Var}(X)/t^2$ 이 나온다.
- $\varphi(x)=e^{\lambda x}$ $(\lambda\gt 0)$ 를 쓰고 $\lambda$ 에 대해 최솟값을 취하면 [Chernoff 한계](chernoff-bound.md)가 나온다.

이 둘이 [집중부등식](concentration-inequalities.md)의 출발점이다.

## 첫째 적률 방법

음이 아닌 정수값 $X$ 에서 $t=1$ 로 두면 $P(X\ne 0)\le E\lbrack X\rbrack$ 이다. 개수의 기댓값이 $1$ 보다 작으면 그런 대상이 하나도 없을 확률이 양수다. 이 논법을 첫째 적률 방법(first moment method)이라 한다. 반대 방향의 하한은 [Paley–Zygmund 부등식](paley-zygmund-inequality.md)이 둘째 적률로 준다.

# 활용

- [확률적 방법](probabilistic-method.md). 나쁜 사건의 개수의 기댓값이 $1$ 보다 작음을 보여 좋은 구조의 존재를 증명한다.
- 무작위 알고리즘. 기대 실행시간이 $T$ 인 알고리즘을 시간 $2T$ 에서 멈추면 실패 확률이 $1/2$ 이하이고, 독립적으로 $k$ 번 되풀이하면 $2^{-k}$ 이하다.
- 확률 수렴. $E\lbrack\vert X\_n-X\vert\rbrack\to 0$ 이면 Markov 부등식으로 $P(\vert X\_n-X\vert\ge\varepsilon)\to 0$ 이므로, $L^1$ 수렴이 확률 수렴을 함의한다.

# 연관 문서

## 선수지식

- [확률변수](random-variables.md)

## 더 알아보기

- [Chebyshev 부등식](chebyshev-inequality.md)
- [Chernoff 한계](chernoff-bound.md)
- [집중부등식](concentration-inequalities.md)

#probability #algorithms #combinatorics
