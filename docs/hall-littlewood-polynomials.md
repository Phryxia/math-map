# Hall–Littlewood 다항식

# 개요

**Hall–Littlewood 다항식(Hall–Littlewood polynomial)** 은 매개변수 $t$ 를 하나 가진 대칭다항식의 모임으로, $t=0$ 이면 Schur 다항식이 되고 $t=1$ 이면 단항 대칭다항식이 된다. 변수 둘에서 Schur 다항식 $x_1^2+x_1x_2+x_2^2$ 와 단항 대칭다항식 $x_1^2+x_2^2$ 는 $x_1x_2$ 의 계수만 $1$ 과 $0$ 으로 다르고, $x_1^2+x_1x_2+x_2^2-t\thinspace x_1x_2$ 가 둘 사이를 잇는다. Hall–Littlewood 다항식은 이 보간을 모든 분할로 넓히고, 두 기저 사이의 전환 계수를 $t$ 의 다항식으로 바꿔 유한 아벨 $p$ 군의 부분군 개수와 유한 일반선형군의 지표값을 셀 수 있게 한다.

# 직관

변수 $x_1,x_2$ 와 분할 $(2)$ 를 본다. 단항식 $x_1^2$ 에 인자 $(x_1-tx_2)/(x_1-x_2)$ 를 곱하고, $x_1$ 과 $x_2$ 를 바꾼 것을 더하면 다음 식이다.

$$
\frac{x_1^2(x_1-tx_2)-x_2^2(x_2-tx_1)}{x_1-x_2}=x_1^2+x_1x_2+x_2^2-t\thinspace x_1x_2
$$

$t=0$ 이면 인자가 $x_1/(x_1-x_2)$ 이고, 이 합은 두 행렬식의 비로 쓴 [Schur 다항식](schur-polynomials.md) $s_{(2)}$ 이다. $t=1$ 이면 인자가 $1$ 이고, 합은 $x_1^2+x_2^2$ 이다.

분할 $(1,1)$ 에서는 같은 계산을 정의 절의 상수로 나누면 $t$ 에 무관하게 $x_1x_2$ 가 나온다. 그래서 $s_{(2)}$ 를 $P_{(2)}+t\thinspace P_{(1,1)}$ 로 쓸 수 있고, 전환 계수 $t$ 는 $t=1$ 에서 Kostka 수 $1$ 이 된다.

# 정의

$n$ 개의 변수 $x_1,\dots,x_n$ 과 길이가 $n$ 이하인 분할 $\lambda$ 에 대해, $\lambda$ 에서 $i$ 가 $m_i$ 번 나오고 $0$ 이 $m_0=n-\ell(\lambda)$ 번 나온다고 하자. 다음 곱을 둔다.

$$
v_\lambda(t)=\prod_{i\ge 0}\prod_{j=1}^{m_i}\frac{1-t^j}{1-t}
$$

**Hall–Littlewood 다항식** 은 다음 식으로 정의한다[^1].

$$
P_\lambda(x;t)=\frac{1}{v_\lambda(t)}\sum_{w\in S_n}w\Bigl(x^\lambda\prod_{i\lt j}\frac{x_i-tx_j}{x_i-x_j}\Bigr)
$$

$w$ 는 변수의 첨자를 바꾼다. 직관 절의 $n=2$, $\lambda=(2)$ 에서는 $m_2=m_0=1$ 이라 $v_\lambda=1$ 이고, 위 합이 직관 절의 식이다. $\lambda=(1,1)$ 에서는 $m_1=2$ 라 $v_\lambda=1+t$ 이고, 합 $(1+t)x_1x_2$ 를 이 값으로 나눈다.

# 성질

## 두 특수화

$P_\lambda(x;0)=s_\lambda(x)$ 이고 $P_\lambda(x;1)=m_\lambda(x)$ 이다[^1]. $m_\lambda$ 는 $x^\lambda$ 의 변수를 바꾼 단항식을 모두 더한 [대칭함수](symmetric-functions.md)다. $P_\lambda$ 들은 $t$ 마다 대칭다항식환의 기저다.

## Kostka–Foulkes 다항식

$s_\lambda$ 를 $P_\mu(x;t)$ 들로 전개했을 때 $P_\mu$ 의 계수를 $K_{\lambda\mu}(t)$ 로 적고 Kostka–Foulkes 다항식(Kostka–Foulkes polynomial)이라 한다. $K_{\lambda\mu}(1)$ 은 Kostka 수 $K_{\lambda\mu}$ 이고, $K_{\lambda\mu}(t)$ 의 계수는 음이 아닌 정수다[^1]. 직관 절에서 $K_{(2),(1,1)}(t)=t$ 다.

Lascoux 와 Schützenberger 는 모양 $\lambda$, 무게 $\mu$ 인 반표준 Young 표 $T$ 마다 $t^{\mathrm{charge}(T)}$ 를 더하면 $K_{\lambda\mu}(t)$ 가 된다는 것을 보였다. charge 는 표에 매기는 음이 아닌 정수 통계량이다.

## Hall 대수

$p$ 는 소수다. 유한 아벨 $p$ 군의 동형류는 분할 $\lambda$ 로 적고, 형 $\lambda$ 인 군 안에서 형 $\mu$ 인 부분군 가운데 몫이 형 $\nu$ 인 것의 개수 $g^\lambda_{\mu\nu}(p)$ 는 $p$ 의 다항식이다. 이 다항식을 Hall 다항식(Hall polynomial)이라 한다.

이 개수를 구조상수로 하는 Hall 대수는 $p^{-n(\lambda)}P_\lambda(x;p^{-1})$ 를 형 $\lambda$ 의 군에 대응시켜 대칭함수환과 동형이 된다[^1]. 여기서 $n(\lambda)$ 는 $(i-1)\lambda_i$ 를 모든 $i$ 에 걸쳐 더한 값이다.

# 활용

- 유한 일반선형군의 지표. $\mathrm{GL}(n,\mathbb F_q)$ 의 멱단 원소 위 지표값인 [Green 다항식](green-functions-finite-groups.md)은 $P_\lambda(x;q^{-1})$ 와 거듭제곱합 대칭함수 사이의 전환 계수에서 나온다. [멱단 지표](unipotent-characters.md)의 값을 이 다항식으로 계산한다[^1].
- Springer 섬유의 코호몰로지. Kostka–Foulkes 다항식을 $t^{n(\mu)}K_{\lambda\mu}(t^{-1})$ 로 뒤집은 것은, 형 $\mu$ 의 멱영 행렬에 대한 Springer 섬유(Springer fiber)의 코호몰로지에 대칭군이 작용할 때 기약표현 $\lambda$ 의 차수별 중복도다.
- Macdonald 다항식. 매개변수를 $q,t$ 둘로 늘린 Macdonald 다항식은 $q=0$ 에서 Hall–Littlewood 다항식이 된다.

[^1]: I. G. Macdonald, *Symmetric Functions and Hall Polynomials*, 2nd ed., Oxford University Press, 1995, 2–3장.

# 연관 문서

## 선수지식

- [Schur 다항식](schur-polynomials.md)

## 더 알아보기

- [유한 Lie 형 군의 Green 함수](green-functions-finite-groups.md)

#combinatorics #algebra #group_theory
