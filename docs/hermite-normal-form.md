# Hermite 표준형

# 개요

**Hermite 표준형(Hermite normal form)** 은 정수 성분 행렬에 정수 범위의 행 연산만 해서 얻는, 계단 꼴이면서 각 피벗 위의 성분이 피벗보다 작은 음 아닌 수인 행렬이다. 정수 벡터 $(4,6)$, $(2,5)$ 의 정수 결합 전체와 $(6,7)$, $(2,1)$ 의 정수 결합 전체가 같은 점들인지는 생성 벡터만 보아서는 알 수 없다. 두 쌍을 각각 행으로 둔 행렬의 Hermite 표준형을 구하면 둘 다 같은 행렬이 나오고, 이것으로 두 집합이 같다는 것이 판정된다.

# 직관

$(4,6)$ 과 $(2,5)$ 를 행으로 둔다. 행을 정수배해서 빼거나 바꾸거나 $-1$ 을 곱해도 행들의 정수 결합 전체는 그대로다.

$$
\begin{pmatrix}4&6\cr 2&5\end{pmatrix}\to\begin{pmatrix}0&-4\cr 2&5\end{pmatrix}\to\begin{pmatrix}2&5\cr 0&4\end{pmatrix}\to\begin{pmatrix}2&1\cr 0&4\end{pmatrix}
$$

첫 단계는 첫째 행에서 둘째 행의 $2$ 배를 뺀 것이고, 첫 열의 $4$ 와 $2$ 에 [유클리드 알고리즘](euclidean-algorithm.md)을 쓴 것과 같다. 둘째 단계는 행을 바꾸고 $-1$ 을 곱했다. 셋째 단계는 첫째 행에서 둘째 행을 빼 $5$ 를 $4$ 로 나눈 나머지 $1$ 로 줄였다.

$(6,7)$ 과 $(2,1)$ 에서 시작하면 첫째 행에서 둘째 행의 $3$ 배를 빼 $(0,4)$ 가 되고, 행을 바꾸면 위의 마지막 행렬과 같은 행렬이 나온다. 두 행렬의 행이 생성하는 정수 결합 전체가 같다.

# 정의

## 단일모듈 행렬

정수 성분 정사각행렬 $U$ 의 [행렬식](determinants.md)이 $\pm1$ 이면 $U$ 를 **단일모듈 행렬(unimodular matrix)** 이라 한다. 역행렬도 정수 성분이므로, $A$ 와 $UA$ 의 행은 같은 정수 결합 전체를 생성한다. 직관 절의 행 연산 하나하나가 단일모듈 행렬을 왼쪽에 곱한 것이다.

## Hermite 표준형

계수가 $m$ 인 $m\times n$ 정수 행렬 $H$ 가 다음을 만족하면 Hermite 표준형이라 한다.[^1]

- 각 행의 첫 $0$ 아닌 성분, 곧 **피벗(pivot)** 이 양수이고, 아래 행의 피벗이 위 행의 피벗보다 오른쪽에 있다.
- 피벗 위의 성분은 $0$ 이상이고 그 피벗보다 작다.

정수 행렬 $A$ 에 대해 $UA=H$ 인 단일모듈 행렬 $U$ 와 Hermite 표준형 $H$ 가 있으면 $H$ 를 $A$ 의 Hermite 표준형이라 한다. 직관 절의 마지막 행렬은 피벗이 $2$, $4$ 이고 둘째 피벗 위 성분 $1$ 이 $0\le1\lt 4$ 이므로 Hermite 표준형이다. 그 앞의 행렬은 둘째 피벗 위 성분이 $5\ge4$ 라서 아니다.

# 성질

## 존재와 유일성

계수가 $m$ 인 모든 $m\times n$ 정수 행렬은 Hermite 표준형을 정확히 하나 가진다.[^1]

존재는 직관 절의 절차로 보인다. 첫 열에 0 아닌 성분이 있으면 행 연산으로 그 열에 유클리드 알고리즘을 써서 최대공약수 하나만 남기고, 나머지 행에서 같은 일을 되풀이한 뒤 피벗 위의 성분을 피벗으로 나눈 나머지로 줄인다.

유일성의 요지. $H$ 와 $H'$ 가 같은 [격자](lattices.md) $L$ 을 행으로 생성하는 Hermite 표준형이라 한다. $L$ 의 원소 가운데 앞 $j-1$ 개 좌표가 $0$ 인 것들의 $j$ 번째 좌표 전체는 $\mathbb Z$ 의 아이디얼이고, 그 양의 생성원이 $H$ 와 $H'$ 의 $j$ 열 피벗이다. 따라서 피벗의 위치와 값이 같다. 두 행렬의 같은 번째 행의 차는 $L$ 에 들고 피벗 열에서 $0$ 이므로 아래 행들의 정수 결합인데, 피벗 위 성분이 둘 다 $0$ 이상 피벗 미만이라 그 결합의 계수가 $0$ 이다.

## 격자의 판정

같은 수의 정수 벡터 두 묶음이 같은 정수 결합 전체를 생성할 필요충분조건은 Hermite 표준형이 같은 것이다. 벡터 $v$ 가 $L$ 에 드는지는 $H$ 의 피벗 열을 왼쪽부터 보아 $v$ 에서 행의 정수배를 빼 나가다가 $0$ 이 되는지로 판정한다. 직관 절의 격자에서 $(4,10)$ 은 $2(2,1)+2(0,4)$ 이므로 들고, $(1,0)$ 은 첫 좌표가 $2$ 의 배수가 아니므로 들지 않는다.

## Smith 표준형과의 차이

[Smith 표준형](smith-normal-form.md)은 행 연산과 열 연산을 함께 써서 $\mathbb Z^n/L$ 의 동형류만 남긴다. Hermite 표준형은 행 연산만 써서 격자 $L$ 자체를 남긴다. 직관 절의 격자는 Smith 표준형이 $\mathrm{diag}(1,8)$ 이라 $\mathbb Z^2/L\cong\mathbb Z/8$ 이지만, 같은 몫을 갖는 다른 격자 $8\mathbb Z\times\mathbb Z$ 와는 Hermite 표준형이 다르다.

## 계산량

행 연산을 그대로 하면 중간 성분의 자릿수가 행렬 크기에 대해 지수적으로 커질 수 있다. Kannan 과 Bachem 은 중간 성분을 제어해 Hermite 표준형과 Smith 표준형을 행렬 크기와 성분의 자릿수에 대한 다항 시간에 구하는 알고리즘을 주었다.[^2]

# 활용

- 격자 기반 암호에서 공개키로 격자의 Hermite 표준형을 내면, 그 기저는 격자만으로 정해지므로 비밀 기저에 대한 정보를 더 드러내지 않는다.[^3] [최단벡터 문제](shortest-vector-problem.md)를 푸는 쪽은 이 기저에서 시작한다.
- 정수 계수 연립방정식 $xA=b$ 의 정수해 존재는 $b$ 가 $A$ 의 행이 생성하는 격자에 드는지와 같고, 격자의 판정 절의 방법으로 확인한다.

[^1]: Henri Cohen, *A Course in Computational Algebraic Number Theory*, Graduate Texts in Mathematics 138, Springer, 1993. 2.4.2 절이 Hermite 표준형의 정의와 존재, 유일성을 다룬다.
[^2]: R. Kannan and A. Bachem, "Polynomial algorithms for computing the Smith and Hermite normal forms of an integer matrix", *SIAM Journal on Computing* 8 (1979), 499–507.
[^3]: Daniele Micciancio, "Improving lattice based cryptosystems using the Hermite normal form", *Cryptography and Lattices* (CaLC 2001), Lecture Notes in Computer Science 2146, Springer, 2001.

# 연관 문서

## 선수지식

- [격자](lattices.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #linear_algebra #algorithms #cryptography
