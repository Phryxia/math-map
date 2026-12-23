# Remez 부등식

# 개요

**Remez 부등식(Remez inequality)** 은 $n$ 차 다항식이 구간의 일부에서 작으면 구간 전체에서도 얼마 이상 커질 수 없다는 것을, 작은 부분의 길이만으로 정하는 부등식이다. 측정값을 이차식으로 맞췄더니 구간 $\lbrack -1,1\rbrack$ 의 절반에서는 오차가 $1$ 이하였을 때, 나머지 절반에서 오차가 얼마까지 커질 수 있는지 묻는다. 오차가 작은 곳이 어디에 흩어져 있든, 이 부등식은 그 길이가 $1$ 이상이라는 것만으로 전체 오차가 $17$ 이하라고 답하고, 그 값은 [Chebyshev 다항식](chebyshev-polynomials.md)으로 정해진다.

# 직관

일차식 $P$ 가 $\lbrack -1,1\rbrack$ 의 길이 $1$ 인 구간 $\lbrack -1,0\rbrack$ 에서 $\lvert P\rvert\le 1$ 이라 하자. 일차식은 직선이므로, 그 구간 밖에서 가장 크게 자라는 것은 $\lbrack -1,0\rbrack$ 의 양 끝에서 $-1$ 과 $1$ 을 지나는 $P(x)=2x+1$ 이다. 이 직선은 $x=1$ 에서 $3$ 이 된다.

이차식에서는 $\lbrack -1,0\rbrack$ 에서 $\lvert P\rvert\le 1$ 이면서 그 밖에서 가장 크게 자라는 것이 이 구간으로 옮긴 Chebyshev 다항식이다. $\lbrack -1,0\rbrack$ 을 $\lbrack -1,1\rbrack$ 로 보내는 일차 변환 $y=2x+1$ 로 $T_2(y)=2y^2-1$ 을 옮기면 $P(x)=2(2x+1)^2-1$ 이고, $x=1$ 에서 $T_2(3)=17$ 이다. Chebyshev 다항식 문서의 구간 밖 성장이 이 값을 준다.

$\lvert P\rvert\le 1$ 인 곳이 구간 하나가 아니라 작은 조각 여럿으로 흩어져 있어도, 조각들의 길이 합이 같으면 같은 상한이 성립한다는 것이 Remez 부등식의 내용이다.

# 정의

$P$ 를 차수 $n$ 이하인 실다항식, $s\in(0,2)$ 라 하고, $\lvert P\rvert\le 1$ 인 점의 집합의 Lebesgue [측도](measure.md) $m$ 이 다음을 만족한다고 하자.

$$
m\bigl(\lbrace x\in\lbrack -1,1\rbrack:\lvert P(x)\rvert\le 1\rbrace\bigr)\ge 2-s
$$

그러면 다음이 성립한다[^1].

$$
\max_{-1\le x\le 1}\lvert P(x)\rvert\le T_n\Bigl(\frac{2+s}{2-s}\Bigr)
$$

$T_n(x)=\cos(n\arccos x)$ 는 $\lbrack -1,1\rbrack$ 에서의 Chebyshev 다항식이고, 오른쪽은 그 다항식을 $1$ 보다 큰 점 $(2+s)/(2-s)$ 까지 이어 계산한 값이다. 이 부등식을 **Remez 부등식** 이라 한다.

예. 직관 절은 $s=1$ 이고 $(2+s)/(2-s)=3$ 이다. $n=1$ 이면 $T_1(3)=3$, $n=2$ 이면 $T_2(3)=17$ 이 상한이다.

# 성질

## 등호

등호는 Chebyshev 다항식을 옮긴 다항식에서 성립한다[^1][^2]. 일차 변환 $y=(2x+s)/(2-s)$ 는 $x=-1$ 을 $y=-1$ 로, $x=1-s$ 를 $y=1$ 로, $x=1$ 을 $y=(2+s)/(2-s)$ 로 보낸다. 그래서 다음 다항식은 길이 $2-s$ 인 구간 $\lbrack -1,1-s\rbrack$ 에서 $\lvert P\rvert\le 1$ 이고, $x=1$ 에서 상한의 값이 된다.

$$
P(x)=T_n\Bigl(\frac{2x+s}{2-s}\Bigr)
$$

## 집합이 구간일 때

$\lvert P\rvert\le 1$ 인 점의 집합이 길이 $2-s$ 이상인 구간 $\lbrack a,b\rbrack$ 를 포함하면 부등식은 Chebyshev 다항식의 구간 밖 성장에서 바로 나온다. $\lbrack a,b\rbrack$ 를 $\lbrack -1,1\rbrack$ 로 보내는 일차 변환으로 $\lbrack -1,1\rbrack$ 의 점은 절댓값 $(2+s)/(2-s)$ 이하인 점으로 간다. $\lbrack a,b\rbrack$ 의 한쪽 끝이 $-1$ 이나 $1$ 에 붙어 있을 때 반대쪽 끝이 가장 멀리 가고, 그 값이 등호 절의 계산이다. 구간 밖에서 $\lvert T_n\rvert$ 가 가장 빨리 자라고 $1$ 보다 큰 쪽에서 증가하므로, 옮긴 $P$ 의 값은 그 점에서의 $T_n$ 이하다.

Remez 부등식은 이 구간의 경우를 측도만 같은 임의의 가측집합으로 넓힌 것이다[^1].

## 지수 다항식과 Turán 보조정리

같은 꼴의 부등식이 다항식 대신 복소수 $\lambda_k$ 를 지수로 둔 지수 함수의 합 $\sum_kc_ke^{\lambda_kx}$ 에서도 성립한다[^2]. $\lambda_k$ 가 순허수 정수이고 집합이 구간이면 삼각다항식에 대한 Turán 보조정리(Turán's lemma)가 된다[^2].

# 활용

- 근사 오차의 전파. 다항식 근사의 오차가 측정 구간의 일부에서만 확인되었을 때, 확인된 부분의 길이로 구간 전체의 오차를 막는다.
- 다항식 크기의 비교. 구간 $J$ 안의 가측집합 $E$ 에 대해 $\sup\_J\lvert P\rvert$ 를 $\sup\_E\lvert P\rvert$ 와 두 집합의 길이로 막는 부등식이 따라 나온다[^2]. [Markov 형제 부등식](markov-brothers-inequality.md)과 함께, 다항식이 작은 곳에서 큰 곳으로 얼마나 빨리 바뀔 수 있는지를 차수로 막는 도구다.

[^1]: T. Erdélyi, "The sharp Remez-type inequality for even trigonometric polynomials on the period", 2018, https://people.tamu.edu/~terdelyi/papers-online/remez18.pdf
[^2]: Wikipedia, "Remez inequality", https://en.wikipedia.org/wiki/Remez_inequality

# 연관 문서

## 선수지식

- [Chebyshev 다항식](chebyshev-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #theorem
