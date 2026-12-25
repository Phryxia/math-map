# 재배열 부등식

# 개요

**재배열 부등식(rearrangement inequality)** 은 두 수의 목록을 짝지어 곱한 것을 더할 때, 큰 것끼리 짝지으면 합이 가장 크고 큰 것과 작은 것을 짝지으면 합이 가장 작다는 부등식이다. 개당 $5$ 천 원, $3$ 천 원, $1$ 천 원인 물건 세 종류를 바구니에 $3$ 개, $2$ 개, $1$ 개씩 담는데, 어느 물건을 몇 개 담을지는 정하지 않았다. 짝짓는 방법은 여섯 가지이고 합계 금액은 방법마다 다르다.

이 부등식은 비싼 물건일수록 많이 담는 짝이 합계 $22$ 천 원으로 가장 비싸고, 비싼 물건일수록 적게 담는 짝이 $14$ 천 원으로 가장 싸다고 답한다. 증명은 순서가 어긋난 두 짝을 맞바꿀 때마다 합이 커진다는 것이다.

# 직관

가격 $5,3,1$ 에 담을 개수를 차례로 붙인 여섯 짝의 합계는 다음과 같다.

| 가격 5 의 개수 | 가격 3 의 개수 | 가격 1 의 개수 | 합계 |
| -------------- | -------------- | -------------- | ---- |
| 3              | 2              | 1              | 22   |
| 3              | 1              | 2              | 20   |
| 2              | 3              | 1              | 20   |
| 2              | 1              | 3              | 16   |
| 1              | 3              | 2              | 16   |
| 1              | 2              | 3              | 14   |

넷째 줄에서는 가격 $5$ 인 물건을 $2$ 개, 가격 $1$ 인 물건을 $3$ 개 담았다. 비싼 쪽이 적게 담겨 순서가 어긋났으므로 두 개수를 맞바꾸면 둘째 줄이 된다. 합계는 $16$ 에서 $20$ 으로 $(5-1)(3-2)=4$ 만큼 커진다.

맞바꿀 때 늘어나는 양은 가격의 차와 개수의 차를 곱한 것이고, 순서가 어긋난 짝에서는 두 차가 모두 양수다. 어긋난 짝이 남아 있는 한 맞바꾸어 합을 늘릴 수 있고, 어긋난 짝이 없는 것은 첫째 줄뿐이다. 그래서 첫째 줄의 $22$ 가 가장 크다. 같은 논법을 반대 방향으로 쓰면 마지막 줄의 $14$ 가 가장 작다.

# 정의

실수 $a_1\le a_2\le\cdots\le a_n$ 과 $b_1\le b_2\le\cdots\le b_n$ 이 주어졌다고 하자. $\lbrace 1,\dots,n\rbrace$ 의 순열(permutation) $\sigma$ 마다 합 $S_\sigma=\sum_i a_ib_{\sigma(i)}$ 를 둔다. **재배열 부등식** 은 다음이다.

$$
a_1b_n+a_2b_{n-1}+\cdots+a_nb_1\le S_\sigma\le a_1b_1+a_2b_2+\cdots+a_nb_n
$$

오른쪽처럼 $a$ 와 $b$ 를 같은 순서로 짝지은 합을 **같은 순서의 합(similarly ordered sum)**, 왼쪽처럼 반대 순서로 짝지은 합을 **반대 순서의 합(oppositely ordered sum)** 이라 한다. 직관 절에서 $a=(1,3,5)$, $b=(1,2,3)$ 이고 같은 순서의 합이 $22$, 반대 순서의 합이 $14$ 다.

# 성질

## 맞바꾸기 증명

$i\lt j$ 인데 $b_{\sigma(i)}\gt b_{\sigma(j)}$ 인 쌍을 $\sigma$ 의 **역전(inversion)** 이라 한다. 그런 쌍에서 $\sigma(i)$ 와 $\sigma(j)$ 를 맞바꾼 순열을 $\tau$ 라 하면 다음이 성립한다.

$$
S_\tau-S_\sigma=(a_j-a_i)\bigl(b_{\sigma(i)}-b_{\sigma(j)}\bigr)\ge 0
$$

맞바꿀 때마다 $S$ 가 줄지 않고 역전의 수는 줄어든다. 맞바꾸기를 되풀이하면 역전이 없는 순열에 이르고, 그 합은 같은 순서의 합이다. 반대 순서의 합이 최소라는 것은 $b$ 대신 $-b$ 에 같은 논법을 쓰면 나온다.

## 등호 조건

$a$ 의 값이 모두 다르고 $b$ 의 값이 모두 다르면, 위의 차는 역전마다 양수다. 이때 최댓값은 $\sigma$ 가 항등순열일 때만, 최솟값은 $\sigma(i)=n+1-i$ 일 때만 나온다. 값이 같은 항이 있으면 그 항끼리의 순서는 합을 바꾸지 않는다.

## Chebyshev 합 부등식

$a$ 와 $b$ 가 같은 순서로 놓여 있으면 다음이 성립한다. 이것을 **Chebyshev 합 부등식(Chebyshev's sum inequality)** 이라 한다.

$$
\frac{1}{n}\sum_{i=1}^na_ib_i\ge\Big(\frac{1}{n}\sum_{i=1}^na_i\Big)\Big(\frac{1}{n}\sum_{i=1}^nb_i\Big)
$$

$b$ 의 첨자를 $k$ 칸씩 돌린 $n$ 개의 순열 $\sigma_k(i)=i+k$ (법 $n$) 의 합을 모두 더하면 $\bigl(\sum_ia_i\bigr)\bigl(\sum_ib_i\bigr)$ 이다. 각 합이 같은 순서의 합 이하이므로 양변을 $n^2$ 으로 나누면 된다. 직관 절의 값에서는 $22/3\approx 7.33$ 이 $3\cdot 2=6$ 이상이다. 두 변의 차가 얼마나 클 수 있는지는 [Grüss 부등식](gruss-inequality.md)이 $a$ 와 $b$ 의 값의 범위로 누른다.

## 산술-기하 평균 부등식의 증명

양수 $x_1,\dots,x_n$ 의 기하평균을 $G$ 라 하고 $c_k=x_1\cdots x_k/G^k$ 로 둔다. $c_0=c_n=1$ 이고 $c_k/c_{k-1}=x_k/G$ 다.

수열 $c_1,\dots,c_n$ 과 $1/c_1,\dots,1/c_n$ 은 반대 순서로 놓인다. $1/c_0,\dots,1/c_{n-1}$ 은 $1/c_1,\dots,1/c_n$ 을 다시 늘어놓은 것이므로 재배열 부등식으로 다음이 나온다.

$$
n=\sum_{k=1}^nc_k\cdot\frac{1}{c_k}\le\sum_{k=1}^nc_k\cdot\frac{1}{c_{k-1}}=\frac{x_1+\cdots+x_n}{G}
$$

양변에 $G/n$ 을 곱하면 [산술-기하 평균 부등식](am-gm-inequality.md)이다.

## 함수의 재배열

유한 개의 수 대신 함수를 다루는 판본이 있다. $\mathbb R^n$ 위의 음이 아닌 함수 $f$ 의 대칭 감소 재배열(symmetric decreasing rearrangement) $f^\ast$ 는 각 높이 $t$ 에서 집합 $\lbrace f^\ast\gt t\rbrace$ 가 $\lbrace f\gt t\rbrace$ 와 부피가 같은, 원점 중심의 공이 되게 만든 함수다. **Hardy–Littlewood 재배열 부등식(Hardy–Littlewood rearrangement inequality)** 은 다음이다[^1].

$$
\int_{\mathbb R^n}f\thinspace g\thinspace dx\le\int_{\mathbb R^n}f^\ast g^\ast\thinspace dx
$$

$f$ 와 $g$ 가 계단함수이면 높이마다 집합의 부피를 나누어 세는 계산이 유한 판본의 같은 순서의 합과 같다.

# 활용

- 작업 순서. 한 기계가 작업 $n$ 개를 차례로 처리하고, $k$ 번째로 처리하는 작업의 처리 시간을 $t_{(k)}$ 라 하자. 그 시간은 자기 자신과 뒤의 작업 $n-k$ 개의 끝나는 시각에 들어가므로 끝나는 시각의 합은 $\sum_k(n-k+1)t_{(k)}$ 다. 계수 $n,n-1,\dots,1$ 이 줄어드는 순서이므로 반대 순서의 합이 최소이고, 짧은 작업부터 처리하는 순서가 끝나는 시각의 합을 가장 작게 한다.
- 부등식의 증명. 성질 절의 Chebyshev 합 부등식과 산술-기하 평균 부등식이 이 부등식으로 증명된다.
- [Faber–Krahn 부등식](faber-krahn.md)의 증명은 첫 고유함수를 대칭 감소 재배열로 바꾸고, 재배열 전후의 적분을 비교한다.

[^1]: G. H. Hardy, J. E. Littlewood and G. Pólya, *Inequalities*, Cambridge University Press (1934), Ch. X.

# 연관 문서

## 선수지식

- [실수](real-numbers.md)

## 더 알아보기

- [Nesbitt 부등식](nesbitt-inequality.md)

#analysis #combinatorics #optimization
