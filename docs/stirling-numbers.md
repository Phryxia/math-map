# Stirling 수

# 개요

**Stirling 수(Stirling number)** 는 원소 $n$ 개를 덩어리 $k$ 개로 나누거나, 원소 $n$ 개를 순환 $k$ 개로 묶는 방법의 수다. 네 사람을 빈 모둠 없이 두 모둠으로 나누는 방법은 셋과 하나로 나누는 $4$ 가지와 둘과 둘로 나누는 $3$ 가지를 합쳐 $7$ 가지다. 네 사람을 원탁 두 개에 빈 원탁 없이 앉히는 방법은 앉는 순서까지 세므로 $11$ 가지가 된다. Stirling 수는 이런 개수를 사람 하나를 더할 때의 점화식으로 계산하고, 두 종류의 수가 거듭제곱과 내림 계승 사이를 바꾸는 계수임을 보인다.

# 직관

$n$ 개의 서로 다른 공을 $k$ 개의 상자에 빈 상자 없이 나누어 담되 상자를 구별하지 않을 때 방법이 몇 가지인지 묻는다. 공이 $3$ 개이고 상자가 $2$ 개이면 한 상자에 공 하나, 다른 상자에 둘이 들어가고, 혼자 있는 공을 고르는 방법이 $3$ 가지이므로 답은 $3$ 이다. 공을 하나 더 넣어 $4$ 개를 $2$ 덩어리로 나눌 때 새 공은 혼자 새 덩어리를 이루거나 이미 있는 덩어리에 들어간다. 앞의 경우는 나머지 $3$ 개를 $1$ 덩어리로 나눈 것에 새 덩어리를 붙인 $1$ 가지, 뒤의 경우는 나머지 $3$ 개를 $2$ 덩어리로 나눈 각각에 새 공이 들어갈 덩어리를 고르는 $3 \times 2 = 6$ 가지여서 합이 $7$ 이다.

이 계산이 점화식 그대로여서, 마지막 원소가 혼자인지 아닌지로 갈라 세면 덩어리 개수를 세는 수가 정해진다. 순열에서도 $n$ 번째 원소가 길이 $1$ 인 순환을 이루거나 앞의 $n-1$ 개로 만든 순환 가운데 어딘가에 끼어든다. 끼어드는 자리가 $n-1$ 개이므로 계수만 달라진다. 원소 $1,2,3$ 의 순열 가운데 순환이 둘인 것은 $(1\thinspace 2)(3)$, $(1\thinspace 3)(2)$, $(2\thinspace 3)(1)$ 의 셋이고, 원소 $4$ 를 더하면 혼자 순환을 이루는 $c(3,1)=2$ 가지와 세 순열의 순환 속 세 자리에 끼어드는 $3\times 3=9$ 가지로 개요의 $11$ 이 나온다.

# 정의

## 제2종 Stirling 수

$n$ 원소 집합을 공집합이 아닌 $k$ 개의 덩어리로 나누는 방법의 수를 $S(n,k)$ 로 쓰고 **제2종 Stirling 수(Stirling number of the second kind)** 라 한다. 직관 절의 계산이 $S(3,2)=3$, $S(4,2)=7$ 이다. 점화식은 다음과 같다.

$$
S(n,k) = k\thinspace S(n-1,k) + S(n-1,k-1)
$$

초깃값은 $S(0,0)=1$ 이고 $n \gt 0$ 에서 $S(n,0)=0$ 이다.

## 제1종 Stirling 수

$n$ 개 원소의 순열 가운데 순환이 정확히 $k$ 개인 것의 수를 $c(n,k)$ 로 쓰고 **부호 없는 제1종 Stirling 수(unsigned Stirling number of the first kind)** 라 한다. 직관 절의 계산이 $c(3,2)=3$, $c(4,2)=11$ 이다.

$$
c(n,k) = (n-1)\thinspace c(n-1,k) + c(n-1,k-1)
$$

부호를 붙인 $s(n,k) = (-1)^{n-k} c(n,k)$ 를 **제1종 Stirling 수(Stirling number of the first kind)** 라 한다.

## 내림 계승

$x^{\underline{k}} = x(x-1)\cdots(x-k+1)$ 을 **내림 계승(falling factorial)** 이라 하고 $x^{\underline 0}=1$ 로 둔다. $x^{\underline 2}=x^2-x$ 이고 $x^{\underline 3}=x^3-3x^2+2x$ 다.

# 성질

## 기저 변환과 역관계

두 Stirling 수가 내림 계승과 거듭제곱을 잇는다[^1].

$$
x^n = \sum_{k=0}^{n} S(n,k)\thinspace x^{\underline{k}}, \qquad x^{\underline{n}} = \sum_{k=0}^{n} s(n,k)\thinspace x^k
$$

$n=2$ 에서 $x^2=x^{\underline 2}+x^{\underline 1}$ 이고 $S(2,2)=S(2,1)=1$ 이다. 정의 절의 $x^{\underline 3}$ 에서 $s(3,2)=-3$ 이고 $c(3,2)=3$ 이다. 그래서 [행렬](matrices.md) $\lbrack S(n,k)\rbrack$ 와 $\lbrack s(n,k)\rbrack$ 은 서로 역행렬이다.

두 전개식은 다항식 공간에서 기저 $\lbrace x^n\rbrace$ 과 $\lbrace x^{\underline{n}}\rbrace$ 사이의 변환이고, 한 기저에서 다른 기저로 갔다 돌아오면 항등변환이다. 따라서 다음이 성립한다. $\delta_{nm}$ 은 $n=m$ 이면 $1$, 아니면 $0$ 이다.

$$
\sum_{k} S(n,k)\thinspace s(k,m) = \delta_{nm}
$$

이 역관계가 유한 차분과 미분을 잇는다. 차분 연산자의 거듭제곱을 미분 연산자의 거듭제곱으로 바꾸는 계수가 Stirling 수다.

## 닫힌 식

제2종 Stirling 수에 다음 식이 성립한다.

$$
S(n,k) = \frac{1}{k!}\sum_{j=0}^{k} (-1)^{j}\binom{k}{j}(k-j)^n
$$

증명은 [포함배제 원리](inclusion-exclusion.md)다. $n$ 개 공을 구별되는 $k$ 개 상자에 넣는 방법이 $k^n$ 가지이고, 빈 상자가 있는 경우를 포함배제로 빼면 전사함수의 개수가 나온다. 상자를 구별하지 않으므로 $k!$ 로 나눈다.

제1종 Stirling 수에는 이런 닫힌 식이 없고, 대신 다음 생성함수가 정보를 담는다.

$$
\sum_{k} c(n,k)\thinspace x^k = x(x+1)\cdots(x+n-1)
$$

## 생성함수

제2종 Stirling 수의 지수형 생성함수(exponential generating function)는 다음과 같다.

$$
\sum_{n \ge k} S(n,k)\thinspace\frac{x^n}{n!} = \frac{(e^x-1)^k}{k!}
$$

덩어리 하나가 공집합이 아닌 집합이므로 그 지수형 생성함수가 $e^x - 1$ 이고, 구별되지 않는 덩어리 $k$ 개를 모으면 $k$ 제곱을 $k!$ 로 나눈다. [생성함수](generating-functions.md)의 집합 분할 합성 규칙이 이 식이다.

$k$ 에 대해 더하면 집합을 아무 개수의 덩어리로 나누는 방법의 수, 곧 [Bell 수](bell-numbers.md)의 생성함수 $e^{e^x-1}$ 이 나온다.

## 최댓값의 자리

고정된 $n$ 에 대해 $S(n,k)$ 는 $k$ 가 커지면 늘다가 줄고, 최댓값을 주는 $k$ 는 $n/\log n$ 규모다. 다항식 $\sum_k S(n,k)x^k$ 의 근이 모두 [실수](real-numbers.md)이므로 수열이 로그 오목이고 봉우리가 하나다.

# 활용

- 집합의 [분할수](partitions.md)와 구별이 뚜렷하다. Stirling 수는 원소가 구별되는 집합의 분할을 세고, 분할수는 구별되지 않는 것의 분할을 센다.
- 적률 계산에서 원적률과 계승적률을 잇는다. [확률변수](random-variables.md) $X$ 에 대해 $E\lbrack X^n\rbrack = \sum_k S(n,k)\thinspace E\lbrack X^{\underline{k}}\rbrack$ 이고, [Poisson 분포](poisson-distribution.md)는 계승적률이 간단하므로 이 식으로 원적률이 나온다.
- 유한 차분법에서 차분 공식의 계수로 나타난다. [다항식 보간](polynomial-interpolation.md)과 수치 미분의 오차항 계산이 내림 계승 기저에서 이루어진다.
- 순열의 순환 개수 분포를 준다. 무작위 순열의 순환 개수는 평균이 $\log n$ 이고 $c(n,k)/n!$ 이 그 분포다.

[^1]: Ronald L. Graham, Donald E. Knuth and Oren Patashnik, *Concrete Mathematics*, 2nd ed., Addison-Wesley (1994), Ch. 6. 두 Stirling 수의 점화식, 역관계, 생성함수가 이 장에 있다.

# 연관 문서

## 선수지식

- [셈의 기본 원리](counting-principles.md)

## 더 알아보기

- [Bell 수](bell-numbers.md)

#combinatorics #probability #analysis
