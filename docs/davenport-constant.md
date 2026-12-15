# Davenport 상수

# 개요

**Davenport 상수(Davenport constant)** 는 유한 Abel 군의 원소를 몇 개 늘어놓으면 반드시 그 가운데 몇 개의 합이 $0$ 이 되는지를 정하는 가장 작은 수다. 시계 눈금 $0,1,\dots,5$ 에서 $6$ 을 법으로 더할 때, 수를 다섯 개 골라도 모두 $1$ 이면 어느 몇 개를 더해도 $6$ 의 배수가 되지 않지만, 여섯 개를 고르면 어떻게 골라도 합이 $6$ 의 배수인 묶음이 생긴다. Davenport 상수는 군마다 이 문턱을 구하고, [비둘기집 원리](pigeonhole-principle.md)와 유한체 위의 다항식 방법으로 그 값을 계산한다.

# 직관

$6$ 을 법으로 한 수 $a_1,\dots,a_6$ 이 있다. 앞에서부터 더한 합 $a_1$, $a_1+a_2$, $\dots$, $a_1+\cdots+a_6$ 은 여섯 개다. 이 가운데 $6$ 의 배수가 있으면 끝나고, 없으면 여섯 개가 나머지 $1,\dots,5$ 다섯 가지에 들어가므로 비둘기집 원리로 두 합의 나머지가 같다. 두 합의 차는 연속한 몇 개의 합이고 $6$ 의 배수다.

반대로 $1$ 다섯 개는 어느 묶음의 합도 $1$ 부터 $5$ 사이여서 $6$ 의 배수가 아니다. 그래서 $6$ 을 법으로 한 수에서 문턱은 정확히 $6$ 이다.

군이 $\mathbb Z/2\oplus\mathbb Z/2$ 이면 원소는 $(0,0),(1,0),(0,1),(1,1)$ 이다. $(1,0),(0,1)$ 두 개는 합이 $0$ 인 묶음이 없다. 세 개를 고르면 $(0,0)$ 이나 같은 원소 둘이 있을 때 바로 묶음이 생기고, 그렇지 않으면 $0$ 아닌 세 원소가 모두 나와 그 합이 $(0,0)$ 이다. 문턱은 $3$ 이고 군의 크기 $4$ 보다 작다.

# 정의

유한 Abel 군 $G$ 의 원소열 $g_1,\dots,g_\ell$ 에서 첨자의 비어 있지 않은 부분집합 $I$ 를 골라 $g_i$ 를 $i\in I$ 에 대해 더한 값이 $0$ 이면, 그 부분열을 **영합 부분열(zero-sum subsequence)** 이라 한다. $G$ 의 **Davenport 상수** $D(G)$ 는 길이가 $\ell$ 인 모든 원소열이 영합 부분열을 가지는 가장 작은 $\ell$ 이다.

예. 직관 절의 계산으로 $D(\mathbb Z/6)=6$, $D(\mathbb Z/2\oplus\mathbb Z/2)=3$ 이다.

$G$ 를 유한 Abel 군의 기본 정리(fundamental theorem of finite abelian groups)로 $\mathbb Z/n_1\oplus\cdots\oplus\mathbb Z/n_r$, $n_1\mid n_2\mid\cdots\mid n_r$ 로 쓰고 다음 수를 둔다.

$$
D^\ast(G)=1+\sum_{i=1}^{r}(n_i-1)
$$

예. $D^\ast(\mathbb Z/2\oplus\mathbb Z/2)=1+1+1=3$ 이다.

# 성질

## 순환군

정리. $D(\mathbb Z/n)=n$ 이다.

증명의 요지. 직관 절의 앞부분 합 논증이 길이 $n$ 인 열에서 영합 부분열을 주고, $1$ 을 $n-1$ 번 늘어놓은 열이 길이 $n-1$ 에서 반례다. 같은 논증으로 모든 $G$ 에서 $D(G)\le\lvert G\rvert$ 다.

## 아래 한계

정리. 모든 유한 Abel 군에서 $D(G)\ge D^\ast(G)$ 다.

증명의 요지. $\mathbb Z/n_i$ 성분의 생성원 $e_i$ 를 $n_i-1$ 번씩 늘어놓은 열은 길이가 $D^\ast(G)-1$ 이다. 부분열의 합의 $i$ 번째 성분은 $e_i$ 를 쓴 횟수이고 $1$ 과 $n_i-1$ 사이이거나 $0$ 이어서, 합이 $0$ 이면 아무것도 쓰지 않은 것이다.

## 기본 Abel p 군

정리. 소수 $p$ 에 대해 $D\bigl((\mathbb Z/p)^r\bigr)=r(p-1)+1$ 이다.

증명의 요지. $n=r(p-1)+1$ 개의 벡터 $a_1,\dots,a_n\in\mathbb F_p^{\thinspace r}$ 를 두고, $a_i$ 의 $j$ 번째 성분을 $a_{ij}$ 로 쓴다. $j=1,\dots,r$ 마다 다음 다항식을 둔다.

$$
P_j(x_1,\dots,x_n)=\sum_{i=1}^{n}a_{ij}\thinspace x_i^{\thinspace p-1}
$$

차수의 합이 $r(p-1)\lt n$ 이고 $0$ 이 공통근이므로, [조합적 영점 정리](combinatorial-nullstellensatz.md) 문서의 Chevalley–Warning 정리(Chevalley–Warning theorem)로 $0$ 이 아닌 공통근 $x$ 가 있다. $x_i^{\thinspace p-1}$ 은 $x_i\ne 0$ 이면 $1$ 이고 $x_i=0$ 이면 $0$ 이다. 그래서 $x_i\ne 0$ 인 첨자의 집합을 $I$ 라 하면 $a_i$ 를 $i\in I$ 에 대해 더한 값이 $0$ 이다.

Olson 은 모든 Abel $p$ 군과 계수(rank)가 $2$ 이하인 모든 Abel 군에서 $D(G)=D^\ast(G)$ 임을 보였다[^1]. 계수가 $4$ 이상인 군 가운데는 $D(G)\gt D^\ast(G)$ 인 것이 있다[^2].

## Erdős–Ginzburg–Ziv 상수와 견주기

원소들의 위수의 최소공배수를 $G$ 의 지수(exponent) $\exp(G)$ 라 한다. $G$ 의 원소 $\ell$ 개마다 길이가 정확히 $\exp(G)$ 인 영합 부분열이 있는 가장 작은 $\ell$ 을 $s(G)$ 라 한다.

조합적 영점 정리 문서의 Erdős–Ginzburg–Ziv 정리(Erdős–Ginzburg–Ziv theorem)가 $s(\mathbb Z/n)=2n-1$ 이고, 이는 $D(\mathbb Z/n)+n-1$ 과 같다. Gao 는 길이가 정확히 $\lvert G\rvert$ 인 영합 부분열을 요구한 문턱이 모든 유한 Abel 군에서 $D(G)+\lvert G\rvert-1$ 과 같음을 보였다.

# 활용

- 대수적 수체의 분해. 대수적 정수환에서 기약원 하나를 소 아이디얼로 분해할 때 나오는 소 아이디얼 개수의 최댓값이 아이디얼 류군(ideal class group) $\mathrm{Cl}(K)$ 의 $D(\mathrm{Cl}(K))$ 다. Davenport 가 이 물음에서 상수를 제기했다.
- 정수의 곱셈 분해. 원소를 기약원의 곱으로 쓰는 방법이 여럿일 때 그 길이의 비가 $D(\mathrm{Cl}(K))/2$ 이하이고, 이 값으로 분해의 비유일성을 잰다.

[^1]: J. E. Olson, "A combinatorial problem on finite abelian groups. I", Journal of Number Theory 1 (1969), 8–10; "II", Journal of Number Theory 1 (1969), 195–199.
[^2]: A. Geroldinger, R. Schneider, "On Davenport's constant", Journal of Combinatorial Theory, Series A 61 (1992), 147–152.

# 연관 문서

## 선수지식

- [비둘기집 원리](pigeonhole-principle.md)
- [조합적 영점 정리](combinatorial-nullstellensatz.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #number_theory #group_theory
