# 선형 점화식

# 개요

**선형 점화식(linear recurrence)** 은 수열의 각 항을 바로 앞의 몇 항에 정해진 상수를 곱해 더한 값으로 정하는 식이다. $a_0=0$, $a_1=1$ 에서 시작해 $a_n=5a_{n-1}-6a_{n-2}$ 로 정한 수열의 $100$ 번째 항을 구하려면, 앞에서부터 $99$ 번 계산하는 방법밖에 없어 보인다.

선형 점화식의 이론은 다항식 하나의 근으로 일반항을 $3^n-2^n$ 같은 닫힌 꼴로 써서, 어느 항이든 바로 계산할 수 있게 한다.

# 직관

$a_n=5a_{n-1}-6a_{n-2}$, $a_0=0$, $a_1=1$ 의 처음 몇 항은 $0,1,5,19,65$ 다. 항이 대략 세 배씩 커지므로 등비수열 $a_n=r^n$ 꼴의 해를 찾아본다.

$r^n=5r^{n-1}-6r^{n-2}$ 의 양변을 $r^{n-2}$ 로 나누면 $r^2-5r+6=0$ 이고, $r=2$ 와 $r=3$ 이 나온다. 점화식의 양변이 수열에 대해 일차이므로 $2^n$ 과 $3^n$ 의 일차결합 $c_12^n+c_23^n$ 도 해다.

처음 두 항에 맞추면 $c_1+c_2=0$, $2c_1+3c_2=1$ 이라 $c_1=-1$, $c_2=1$ 이다. 일반항은 $a_n=3^n-2^n$ 이고, $n=4$ 에서 $81-16=65$ 로 앞의 계산과 같다.

# 정의

## 선형 점화식

상수 $c_1,\dots,c_k$ 와 $c_k\ne 0$ 에 대해 모든 $n\ge 0$ 에서 다음을 만족하는 수열 $(a_n)$ 을 차수 $k$ 의 상수 계수 선형 점화식의 해라 한다.

$$
a_{n+k}=c_1a_{n+k-1}+c_2a_{n+k-2}+\cdots+c_ka_n
$$

처음 $k$ 항 $a_0,\dots,a_{k-1}$ 을 정하면 나머지 항이 모두 정해진다. 직관 절은 $k=2$, $c_1=5$, $c_2=-6$ 이다.

## 특성다항식

점화식의 **특성다항식(characteristic polynomial)** 은 다음 다항식이다.

$$
\chi(x)=x^k-c_1x^{k-1}-\cdots-c_k
$$

직관 절에서는 $\chi(x)=x^2-5x+6=(x-2)(x-3)$ 이다.

# 성질

## 해 공간

한 점화식의 해 전체는 덧셈과 상수배에 대해 닫혀 있고, 처음 $k$ 항을 주는 사상이 해 공간에서 $k$ 차원 공간으로 가는 전단사 선형사상이다. 그러므로 해 공간은 $k$ 차원 [벡터 공간](vector-spaces.md)이다.

## 서로 다른 근

$\chi$ 의 근 $r_1,\dots,r_k$ 가 서로 다르면 모든 해는 다음 꼴이다.

$$
a_n=\alpha_1r_1^n+\alpha_2r_2^n+\cdots+\alpha_kr_k^n
$$

각 $r_i^n$ 은 $\chi(r_i)=0$ 이라 해이고, 처음 $k$ 항에 맞추는 연립방정식의 계수 행렬은 $r_1,\dots,r_k$ 의 [Vandermonde 행렬](vandermonde-matrices.md)이다. 근이 서로 다르면 이 행렬이 가역이라 계수 $\alpha_i$ 가 하나로 정해진다.

## 중근

근 $r$ 의 중복도가 $m$ 이면 $r^n, nr^n, \dots, n^{m-1}r^n$ 이 모두 해이고, 이 꼴의 수열을 근마다 모으면 해 공간의 기저가 된다. $a_n=4a_{n-1}-4a_{n-2}$ 는 $\chi(x)=(x-2)^2$ 이라 해가 $(\alpha+\beta n)2^n$ 이다.

## 동반행렬

연속한 $k$ 항을 모은 벡터 $v_n=(a_n,\dots,a_{n+k-1})$ 은 $v_{n+1}=Cv_n$ 을 만족한다. $C$ 는 마지막 행이 $(c_k,\dots,c_1)$ 이고 그 위가 한 칸 밀린 단위행렬인 **동반행렬(companion matrix)** 이고, $C$ 의 특성다항식이 $\chi$ 다. $v_n=C^nv_0$ 이므로 $C^n$ 을 거듭제곱의 제곱으로 계산하면 $a_n$ 을 $O(k^3\log n)$ 번의 연산으로 구할 수 있다.

## Kitamasa 법

$x^n$ 을 $\chi(x)$ 로 나눈 나머지를 $r(x)$ 라 하고 그 $x^i$ 계수를 $r_i$ 라 하면 다음이 성립한다.

$$
a_n=r_0a_0+r_1a_1+\cdots+r_{k-1}a_{k-1}
$$

수열을 한 칸 당기는 사상을 $S$ 라 하면 점화식은 $\chi(S)a=0$ 이다. $x^n=q(x)\chi(x)+r(x)$ 이므로 $S^na=r(S)a$ 이고, 두 수열의 $0$ 번째 항을 비교하면 위 식이 나온다.

직관 절의 점화식에서는 $x^2\equiv 5x-6$ 을 거듭 쓰면 $x^4\equiv 65x-114$ 이고, $a_4=65a_1-114a_0=65$ 다. 나머지 $x^n\bmod\chi$ 를 거듭제곱의 제곱으로 구하면 곱셈 한 번이 $O(k^2)$ 이므로 $a_n$ 을 $O(k^2\log n)$ 번의 연산으로 구할 수 있다. 이 방법을 **Kitamasa 법(Kitamasa method)** 이라 한다.

## 생성함수

해의 [생성함수](generating-functions.md)는 분모가 $1-c_1x-\cdots-c_kx^k$ 이고 분자의 차수가 $k$ 보다 작은 유리함수이고, 그 역도 성립한다. 직관 절의 수열의 생성함수는 다음 식이다.

$$
\sum_{n\ge 0}(3^n-2^n)x^n=\frac{x}{1-5x+6x^2}
$$

## 영점 집합

정수 계수 점화식의 해에서 $a_n=0$ 인 $n$ 의 집합은 유한 집합과 유한 개의 등차수열의 합집합이다. 이를 **Skolem–Mahler–Lech 정리(Skolem–Mahler–Lech theorem)** 라 한다[^1].

# 활용

- [Fibonacci 수](fibonacci-numbers.md). Fibonacci 수는 $\chi(x)=x^2-x-1$ 인 점화식의 해이고, 서로 다른 두 근으로 Binet 공식이 나온다.
- 다항식의 근. [Bernoulli 법](bernoulli-method.md)은 다항식의 계수로 세운 선형 점화식을 돌려, 이웃한 항의 비로 절댓값이 가장 큰 근을 구한다.
- 짧은 점화식 찾기. [Berlekamp–Massey 알고리즘](berlekamp-massey.md)은 수열의 처음 $2k$ 항에서 그 수열을 만족하는 가장 짧은 선형 점화식을 찾는다.
- 선형 되먹임 자리이동 레지스터. [선형 되먹임 자리이동 레지스터](linear-feedback-shift-registers.md)의 출력은 유한체 위의 선형 점화식의 해다.
- 디지털 필터. [IIR 필터](iir-filters.md)(infinite impulse response filter)는 입력이 더해진 선형 점화식으로 출력을 계산한다.

[^1]: C. Lech, "A note on recurring series", *Arkiv för Matematik* 2 (1953), 417–421.

# 연관 문서

## 선수지식

- [생성함수](generating-functions.md)
- [Vandermonde 행렬](vandermonde-matrices.md)

## 더 알아보기

- [Fibonacci 수](fibonacci-numbers.md)
- [Perrin 수](perrin-numbers.md)
- [Bernoulli 법](bernoulli-method.md)
- [선형 되먹임 자리이동 레지스터](linear-feedback-shift-registers.md)
- [Berlekamp–Massey 알고리즘](berlekamp-massey.md)

#combinatorics #linear_algebra #algorithms
