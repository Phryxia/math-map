# 조합적 설계

# 개요

**조합적 설계(combinatorial design)** 는 유한집합의 부분집합들을 골라, 원소들이 어느 조합으로든 같은 횟수만큼 함께 나오도록 짠 것이다. 학생 $15$ 명이 매일 세 명씩 다섯 줄로 걸어, 일주일 동안 어느 두 학생도 같은 줄에 정확히 한 번 서게 할 수 있는지 묻는 Kirkman 의 문제가 이런 설계의 예다. 두 학생의 쌍은 $105$ 개이고 한 줄이 쌍 $3$ 개를 쓰므로 줄은 $35$ 개, 곧 하루 다섯 줄씩 $7$ 일이 필요하다. 조합적 설계의 이론은 이런 셈으로 존재의 필요조건을 얻고, [유한체](finite-fields.md)와 군으로 실제 배치를 만든다.

# 직관

일곱 사람이 모여 셋씩 조를 짠다. 두 사람이 같은 조에 들어가는 일이 어느 쌍에나 정확히 한 번씩만 생기게 하려면 조를 몇 개 만들어야 하는가. 쌍은 $\binom{7}{2} = 21$ 개이고 조 하나가 $\binom{3}{2} = 3$ 개의 쌍을 덮으며 쌍마다 정확히 한 번 덮여야 하므로 조는 $21/3 = 7$ 개다. 한 사람은 나머지 여섯 명과 각각 한 번씩 만나야 하고 조 하나에서 두 명을 만나므로 그 사람이 드는 조는 $6/2 = 3$ 개다.

이 수들을 만족하는 배치가 실제로 있다. $\lbrace 1,2,3\rbrace$, $\lbrace 1,4,5\rbrace$, $\lbrace 1,6,7\rbrace$, $\lbrace 2,4,6\rbrace$, $\lbrace 2,5,7\rbrace$, $\lbrace 3,4,7\rbrace$, $\lbrace 3,5,6\rbrace$ 을 확인하면 모든 쌍이 정확히 한 번 나오고, 이 배치를 Fano 평면(Fano plane)이라 한다. 세는 식은 조의 개수와 한 사람이 드는 조의 개수를 정해 주지만 그런 배치가 있다고 보장하지는 않는다.

# 정의

## 블록 설계

$v$ 개 원소의 집합 $X$ 와 크기 $k$ 인 부분집합들의 족 $\mathcal B$ 가 있다고 하자. $X$ 의 모든 원소쌍이 정확히 $\lambda$ 개의 블록에 함께 들어가면 매개변수가 $(v, k, \lambda)$ 인 **균형 불완전 블록 설계(balanced incomplete block design, BIBD)** 라 한다. $\mathcal B$ 의 원소를 **블록(block)** 이라 한다. 블록 수를 $b$, 한 원소가 드는 블록 수를 $r$ 이라 쓴다. 직관 절의 Fano 평면은 $(7,3,1)$ 설계이고 $b=7$, $r=3$ 이다.

## Steiner 계

블록 크기가 $k$ 이고 $X$ 의 크기 $t$ 인 부분집합마다 그것을 담는 블록이 정확히 하나이면 **Steiner 계(Steiner system)** $S(t,k,v)$ 라 한다. $S(2,3,v)$ 를 **Steiner 삼중계(Steiner triple system)** 라 한다. Fano 평면은 $S(2,3,7)$ 이고, $\lbrace 1,2,3\rbrace$ 하나를 블록으로 둔 것은 $S(2,3,3)$ 이다.

## 유한 사영평면

차수 $n$ 인 [유한 사영평면](finite-projective-planes.md)은 $S(2, n+1, n^2+n+1)$ 이다. 점이 $n^2+n+1$ 개, 직선이 같은 개수이고, 두 점이 한 직선을 정하며 두 직선이 한 점에서 만난다. Fano 평면은 차수 $2$ 인 사영평면이다.

## 대칭 설계

$b = v$ 인 블록 설계를 **대칭 설계(symmetric design)** 라 한다. Fano 평면은 $b=v=7$ 이라 대칭 설계다.

# 성질

## 매개변수의 관계

원소와 블록의 쌍을 두 가지로 세면 다음이 나온다.

$$
bk = vr, \qquad \lambda(v-1) = r(k-1)
$$

앞의 식은 (원소, 그 원소를 담은 블록) 쌍의 개수이고, 뒤의 식은 한 원소를 고정하고 (다른 원소, 둘을 담은 블록) 쌍을 센 것이다. 대칭 설계에서는 $r = k$ 이고, 두 블록의 교집합 크기가 항상 $\lambda$ 다.

## 존재의 필요조건

위 두 식을 $r$ 과 $b$ 에 대해 풀면 $r=\lambda(v-1)/(k-1)$, $b=vr/k$ 이고, 이 둘이 정수여야 한다. Steiner 삼중계 $S(2,3,v)$ 는 $k=3$, $\lambda=1$ 이라 $r=(v-1)/2$, $b=v(v-1)/6$ 이다. $r$ 이 정수이려면 $v$ 가 홀수이고, $b$ 가 정수이려면 $v(v-1)$ 이 $6$ 의 배수여야 하므로 $v \equiv 1$ 또는 $3 \pmod 6$ 이다. Kirkman 은 이 조건을 만족하는 모든 $v$ 에 대해 실제 구성을 주었다.[^1]

$t$ 가 클수록 조건이 늘어난다. $S(t,k,v)$ 가 있으면 $0\le i\le t$ 마다 크기 $i$ 인 부분집합 하나를 담는 블록 수가 그 부분집합에 관계없이 다음 값으로 정해진다.

$$
\lambda_i=\binom{v-i}{t-i}\Big/\binom{k-i}{t-i}
$$

크기 $i$ 인 부분집합을 고정하고, 그것을 넓힌 크기 $t$ 인 부분집합과 그것을 담은 블록의 쌍을 두 가지로 세면 이 식이 나온다. 이 값들이 모두 정수여야 한다.

## Fisher 부등식

Fisher 부등식(Fisher's inequality)에 따르면 $\lambda \ge 1$ 이고 $k \lt v$ 인 블록 설계에서 $b \ge v$ 다.

증명은 결합행렬(incidence matrix) $N$ 을 쓴다. $N$ 은 $v \times b$ [행렬](matrices.md)이고 원소 $i$ 가 블록 $j$ 에 들어가면 성분이 $1$ 이다. 설계의 조건에서 다음이 나온다.

$$
NN^{\top} = (r-\lambda)I + \lambda J
$$

$I$ 는 $v\times v$ 단위행렬, $J$ 는 모든 성분이 $1$ 인 $v\times v$ 행렬이다. $NN^{\top}$ 의 $(i,i)$ 성분은 원소 $i$ 를 담은 블록 수 $r$ 이고, $i\ne i'$ 일 때 $(i,i')$ 성분은 두 원소를 함께 담은 블록 수 $\lambda$ 이므로 이 식이 성립한다.

$\lambda(v-1)=r(k-1)$ 과 $k\lt v$ 에서 $r\gt\lambda$ 다. $J$ 의 [고윳값](eigenvalues.md)은 $v$ 하나와 $0$ 이 $v-1$ 개이므로 $NN^{\top}$ 의 고윳값은 $r-\lambda+\lambda v$ 하나와 $r-\lambda$ 가 $v-1$ 개이고, 모두 양수라 $NN^{\top}$ 의 계수가 $v$ 다. 곱의 계수는 각 인자의 계수 이하이므로 $N$ 의 계수가 $v$ 이상이고, $N$ 의 열은 $b$ 개뿐이므로 $b \ge v$ 다.

## 유한체와 차분집합에서의 구성

차수 $q$ 인 유한체가 있으면 3차원 [벡터 공간](vector-spaces.md)의 1차원 부분공간을 점, 2차원 부분공간을 직선으로 삼아 차수 $q$ 인 사영평면을 얻는다. 점의 개수는 $(q^3-1)/(q-1) = q^2+q+1$ 이다.

[차분집합](difference-sets.md)으로도 설계를 만든다. 군 $G$ 의 부분집합 $D$ 가 $0$ 이 아닌 모든 원소를 차 $d_i - d_j$ 로 정확히 $\lambda$ 번 표현하면, $D$ 의 평행이동 전체가 대칭 설계를 이룬다. Fano 평면은 $\mathbb Z/7$ 에서 $D = \lbrace 1,2,4\rbrace$ 로 얻는다.

# 활용

- [Mathieu 군](mathieu-groups.md)이 Steiner 계 $S(5,8,24)$ 의 자기동형군으로 나타나고, 그 설계의 블록은 [Golay 부호](golay-codes.md)의 무게 $8$ 짜리 부호어다. $M\_{24}$ 는 $24$ 점 위에 5 중 추이적(5-transitive)으로 작용한다.
- [오류정정부호](error-correcting-codes.md)와 설계가 서로를 준다. Golay 부호의 무게 $8$ 인 부호어들이 $S(5,8,24)$ 의 블록이고, 반대로 설계의 결합행렬이 부호를 정의한다.
- 통계 실험 설계에서 처리를 블록에 배치하는 문제가 균형 불완전 블록 설계다. 모든 처리쌍이 같은 횟수로 비교되므로 추정량의 분산이 처리쌍마다 같아진다.
- 유한 사영평면이 상호 직교 [Latin 방진](latin-squares.md)과 대응한다. 차수 $n$ 인 사영평면이 있는 것과 크기 $n$ 인 직교 Latin 방진이 $n-1$ 개 있는 것이 동치다.

[^1]: T. P. Kirkman, "On a problem in combinations", *Cambridge and Dublin Mathematical Journal* 2 (1847), 191–204. Steiner 삼중계의 존재 조건과 구성이 이 논문의 내용이다.

# 연관 문서

## 선수지식

- [셈의 기본 원리](counting-principles.md)

## 더 알아보기

- [Latin 방진](latin-squares.md)
- [Assmus–Mattson 정리](assmus-mattson-theorem.md)
- [Hadamard 행렬](hadamard-matrices.md)
- [Bruck–Ryser–Chowla 정리](bruck-ryser-chowla.md)
- [차분집합](difference-sets.md)

#combinatorics #algebra #number_theory
