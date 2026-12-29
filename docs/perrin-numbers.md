# Perrin 수

# 개요

**Perrin 수(Perrin numbers)** 는 $3,0,2$ 에서 시작해 각 항을 두 칸 앞과 세 칸 앞의 항의 합으로 정하는 정수열이다[^1]. 이 수열을 손으로 적어 보면 $p$ 가 소수일 때마다 $p$ 번째 항이 $p$ 로 나누어떨어지고, 작은 합성수에서는 그렇지 않다. 그래서 $n$ 번째 항이 $n$ 으로 나누어떨어지는지를 소수 판정에 써 볼 수 있는데, 이 판정은 소수를 놓치지 않지만 271441 처럼 통과하는 합성수가 드물게 있다. Perrin 수는 그 나누어떨어짐을 세제곱 방정식의 근의 거듭제곱 합으로 증명하고, 통과하는 합성수가 얼마나 드문지를 따진다.

# 직관

처음 몇 항은 다음과 같다[^1].

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| - | - | - | - | - | - | - | - | - | - | - | - | - | - | - |
| P(n) | 3 | 0 | 2 | 3 | 2 | 5 | 5 | 7 | 10 | 12 | 17 | 22 | 29 | 39 |

소수 자리를 보면 $P(5)=5$, $P(7)=7$, $P(11)=22=2\cdot 11$, $P(13)=39=3\cdot 13$ 이고, 더 가면 $P(17)=119=7\cdot 17$, $P(19)=209=11\cdot 19$ 다. 합성수 자리는 $P(4)=2$, $P(6)=5$, $P(8)=10$, $P(9)=12$, $P(10)=17$ 로 모두 그 자리의 수로 나누어떨어지지 않는다.

항이 커지는 빠르기는 일정한 비율에 가까워진다. $P(20)/P(19)=277/209\approx 1.3254$ 이고, 이 비율은 방정식 $x^3=x+1$ 의 실근 $1.3247\ldots$ 로 간다.

# 정의

## 점화식

다음 점화식으로 정한 수열 $P(n)$ 을 **Perrin 수** 라 한다[^1].

$$
P(0)=3,\quad P(1)=0,\quad P(2)=2,\qquad P(n)=P(n-2)+P(n-3)
$$

같은 식을 $P(n-3)=P(n)-P(n-2)$ 로 거꾸로 쓰면 음의 첨자로도 이어지고, $P(-1)=-1$, $P(-2)=1$, $P(-3)=2$ 다[^1]. 같은 점화식에 처음 값만 $1,1,1$ 로 바꾼 것이 Padovan 수열(Padovan sequence)이고, 두 수열의 관계는 [Lucas 수열](lucas-sequences.md)의 Lucas 수와 [Fibonacci 수](fibonacci-numbers.md)의 관계와 같다[^1].

## 플라스틱 비

[선형 점화식](linear-recurrences.md)의 특성방정식은 $x^3-x-1=0$ 이다. 이 식의 실근 $\rho\approx 1.324718$ 을 **플라스틱 비(plastic ratio)** 라 한다[^1].

# 성질

## 근의 거듭제곱 합

$x^3-x-1$ 의 세 근을 $\alpha,\beta,\gamma$ 라 하면 근과 계수의 관계로

$$
\alpha+\beta+\gamma=0,\qquad\alpha\beta+\beta\gamma+\gamma\alpha=-1,\qquad\alpha\beta\gamma=1
$$

이다. $s(n)=\alpha^n+\beta^n+\gamma^n$ 으로 두면 각 근이 $x^n=x^{n-2}+x^{n-3}$ 을 만족하므로 $s(n)$ 도 같은 점화식을 따른다. 처음 값은 $s(0)=3$, $s(1)=0$ 이고, 다음 식에서 $s(2)=2$ 다.

$$
s(2)=(\alpha+\beta+\gamma)^2-2(\alpha\beta+\beta\gamma+\gamma\alpha)=0+2
$$

그래서 모든 $n$ 에서 $P(n)=\alpha^n+\beta^n+\gamma^n$ 이다.

$\alpha=\rho$ 로 두면 나머지 두 근은 켤레복소수이고 $\vert\beta\vert^2=\beta\gamma=1/\rho$ 라 절댓값이 $1$ 보다 작다. 따라서 $\beta^n+\gamma^n\to 0$ 이고, $n$ 이 크면 $P(n)$ 은 $\rho^n$ 에 가장 가까운 정수다. $\rho^{20}\approx 276.993$ 이고 $P(20)=277$ 이다.

## 소수의 나누어떨어짐

$p$ 가 소수이면 $p$ 는 $P(p)$ 를 나눈다[^1].

증명. 다항식 $(a+b+c)^p-a^p-b^p-c^p$ 의 각 계수는 다항계수 $\frac{p!}{i!j!k!}$ ($i+j+k=p$, 셋 다 $p$ 보다 작음) 이고, 분자의 $p$ 가 분모에서 지워지지 않으므로 모두 $p$ 의 배수다. 이 다항식은 대칭이므로 $p\thinspace S(a,b,c)$ 로 쓰이고, $S$ 는 정수 계수의 대칭 다항식이다. 정수 계수 대칭 다항식은 기본 대칭 다항식의 정수 계수 다항식이므로, 근을 넣은 $S(\alpha,\beta,\gamma)$ 는 정수다. $\alpha+\beta+\gamma=0$ 이므로

$$
P(p)=\alpha^p+\beta^p+\gamma^p=-p\thinspace S(\alpha,\beta,\gamma)
$$

이고 $P(p)$ 는 $p$ 의 배수다. 이 논증은 [Fermat 소정리](fermat-euler-theorem.md)에서 $(a+b)^p\equiv a^p+b^p\pmod p$ 를 쓰는 것과 같은 꼴이다.

## Perrin 유사소수

$n$ 이 $P(n)$ 을 나누는 합성수를 **Perrin 유사소수(Perrin pseudoprime)** 라 한다. 가장 작은 것은 $271441=521^2$ 이고, 그다음은 $904631=7\cdot 13\cdot 9941$ 이다. $10^9$ 아래에 열일곱 개가 있고, 그 가운데 $16532714=2\cdot 11^2\cdot 53\cdot 1289$ 처럼 짝수인 것도 있다[^1]. Perrin 유사소수는 무한히 많다[^1].

$P(n)\bmod n$ 은 $n$ 번까지 점화식을 돌리지 않아도 된다. 다음 행렬의 거듭제곱을 제곱을 되풀이해 구하면 곱셈 $O(\log n)$ 번으로 얻는다.

$$
\begin{pmatrix}P(k+1)\cr P(k)\cr P(k-1)\end{pmatrix}=\begin{pmatrix}0&1&1\cr 1&0&0\cr 0&1&0\end{pmatrix}\begin{pmatrix}P(k)\cr P(k-1)\cr P(k-2)\end{pmatrix}
$$

```javascript
function perrinMod(n) {
  const mul = (A, B) =>
    A.map((row) => B[0].map((_, j) => row.reduce((s, a, k) => (s + a * B[k][j]) % n, 0)));
  let R = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  let X = [[0, 1, 1], [1, 0, 0], [0, 1, 0]];
  for (let e = n - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2) R = mul(R, X);
    X = mul(X, X);
  }
  return (2 * R[0][0] + 3 * R[0][2]) % n;
}
```

$n\ge 3$ 에서 이 함수는 $X^{n-2}$ 를 처음 벡터 $(P(2),P(1),P(0))=(2,0,3)$ 에 걸어 $P(n)\bmod n$ 을 낸다. $n$ 을 $10^6$ 까지 돌리면 $0$ 을 내는 합성수가 $271441$ 과 $904631$ 둘뿐이고, $20000$ 아래의 소수는 모두 $0$ 을 낸다.

## 순환 그래프의 극대 독립집합

[독립집합](independent-set.md)이 다른 정점을 하나도 더할 수 없으면 극대 독립집합이라 한다. 정점 $n$ 개의 순환 그래프 $C\_n$ 의 극대 독립집합의 수는 $n\ge 2$ 에서 $P(n)$ 이다[^1]. $C\_5$ 에서는 이웃하지 않는 두 정점을 고르는 다섯 가지가 극대 독립집합이고 $P(5)=5$ 다. 정점 하나만 고르면 반대편 두 정점을 더할 수 있어 극대가 아니고, 셋을 고르면 둘은 이웃한다. $n=3,\dots,12$ 에서 모든 부분집합을 훑어 세면 $3,2,5,5,7,10,12,17,22,29$ 로 표와 같다.

# 활용

- 확률적 소수 판정. $n$ 이 $P(n)$ 을 나누지 않으면 $n$ 은 확실히 합성수다. 나누면 대부분 소수이지만 Perrin 유사소수일 수 있다. $10^9$ 아래 열일곱 개 가운데 넷은 밑 $2$ 의 Fermat 유사소수이기도 하고, Lucas 유사소수와는 겹치는 일이 드물어 두 판정을 함께 쓰면 통과하는 합성수가 더 준다[^1].
- 그래프 세기. 순환 그래프의 극대 독립집합처럼, 점화식 $a(n)=a(n-2)+a(n-3)$ 을 따르는 세기 문제의 답이 Perrin 수와 Padovan 수열로 적힌다.

[^1]: Wikipedia, "Perrin number", https://en.wikipedia.org/wiki/Perrin_number

# 연관 문서

## 선수지식

- [선형 점화식](linear-recurrences.md)
- [Fermat 소정리와 Euler 정리](fermat-euler-theorem.md)

## 더 알아보기

- [Padovan 수열](padovan-sequence.md)

#combinatorics #number_theory
