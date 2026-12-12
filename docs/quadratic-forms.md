# 이차형식

# 개요

**이차형식(quadratic form)** 은 $x^2+3xy-y^2$ 처럼 모든 항의 차수가 $2$ 인 다항식이다. $x^2+y^2$ 과 $x^2+2xy+2y^2$ 은 모양이 다르지만, 변수를 $x\mapsto x-y$ 로 바꾸면 둘째가 첫째가 된다. 두 형식이 정수로 나타내는 값의 집합도 그래서 같다. 이차형식의 이론은 변수를 바꾸어 같아지는 형식들을 하나로 묶고, 그 묶음을 [실수](real-numbers.md), 유리수, 정수에서 각각 분류한다.

# 직관

$x^2+y^2$ 의 값으로 어떤 양의 정수가 나오는지 묻는다. $1,2,4,5,8,9,10$ 은 나오고 $3,6,7$ 은 나오지 않는다. 작은 수를 손으로 세는 것 말고 판정하는 방법이 필요하다.

[정수의 합동](modular-arithmetic.md)으로 걸러 본다. 제곱수를 $4$ 로 나눈 나머지는 $0$ 또는 $1$ 이므로 $x^2+y^2$ 를 $4$ 로 나눈 나머지는 $0,1,2$ 뿐이다. 나머지가 $3$ 인 $3,7,11,15$ 가 한 번에 걸러진다. 그런데 $6$ 은 나머지가 $2$ 인데도 값이 아니다. $4$ 로 보는 것으로는 부족하다.

법을 키운다. 제곱수를 $9$ 로 나눈 나머지는 $0,1,4,7$ 이고 둘을 더해 나오는 나머지는 $0,1,2,4,5,7,8$ 이다. $6$ 은 그 안에 없으므로 $x^2+y^2=6$ 은 정수해가 없다. $4$ 에서 막힌 수가 $9$ 에서 걸러졌고, $9$ 는 소수 $3$ 의 거듭제곱이다.

소수 하나를 골라 그 거듭제곱 법으로 계속 키워 가며 보는 것이 [p 진수](p-adic-numbers.md)의 정수에서 보는 것이고, 거기에 값이 음수가 아니어야 한다는 실수에서의 조건이 붙는다. 유리수 위에서는 이 조건들이 전부다. 실수체와 모든 $p$ 진체에서 해가 있으면 유리수 해가 있다는 것이 Hasse–Minkowski 정리(Hasse–Minkowski theorem)다. 정수 해는 여기서 한 걸음 더 들어가야 한다.

# 정의

체 $K$ 위의 $n$ 변수 **이차형식** 은

$$q(x_1,\dots,x_n)=\sum_{i\le j}a_{ij}x_ix_j,\qquad a_{ij}\in K$$

꼴의 다항식이다. $\mathrm{char}\thinspace K$ 는 $K$ 의 표수(characteristic), 곧 $1$ 을 몇 번 더해야 $0$ 이 되는지의 최소 횟수이고 그런 횟수가 없으면 $0$ 이다. $\mathrm{char}\thinspace K\ne 2$ 이면 대칭 [행렬](matrices.md) $A$ 가 유일하게 있어 $q(x)=x^{T}Ax$ 이다. $x^2+2xy+2y^2$ 의 행렬은 다음과 같다.

$$
\begin{pmatrix}1&1\cr 1&2\end{pmatrix}
$$

## 동치

가역행렬 $P\in\mathrm{GL}\_n(K)$ 에 대해 $q'(x)=q(Px)$ 를 $q$ 와 **동치(equivalent)** 라 한다. 행렬 쪽에서는 $A\mapsto P^{T}AP$ 다. $\det(P^{T}AP)=(\det P)^2\det A$ 이므로 $\det A$ 의 제곱류 $\det A\cdot(K^{\ast})^2$ 가 동치에 불변이고, 이것을 **판별식(discriminant)** 이라 한다. 개요의 치환은 첫 행이 $(1,-1)$, 둘째 행이 $(0,1)$ 인 $P$ 이고, $x^2+2xy+2y^2$ 의 [행렬식](determinants.md) $1$ 과 $x^2+y^2$ 의 행렬식 $1$ 이 같다.

$\det A\ne 0$ 인 형식을 **비퇴화(nondegenerate)** 라 한다. $q(x)=0$ 인 $x\ne 0$ 이 있으면 $q$ 를 **등방적(isotropic)** 이라 한다. $x^2-y^2$ 은 $(1,1)$ 에서 $0$ 이므로 $\mathbb Q$ 위에서 등방적이고, $x^2+y^2$ 은 $\mathbb R$ 위에서 등방적이 아니다.

## 표현

$c\in K$ 에 대해 $q(x)=c$ 의 해가 있으면 $q$ 가 $c$ 를 **표현한다(represent)** 고 한다. $x^2+y^2$ 은 정수 $5=2^2+1^2$ 을 표현하고 $6$ 은 표현하지 않는다. 정수 계수 형식에서 해를 $\mathbb Z^n$ 으로 제한한 것이 정수 표현이고, $\mathbb Q^n$ 으로 두면 유리 표현이다.

# 성질

## 대각화

$\mathrm{char}\thinspace K\ne 2$ 이면 모든 이차형식은 대각형식 $a_1x_1^2+\dots+a_nx_n^2$ 과 동치다.

증명은 변수 개수에 대한 귀납이다. $q\ne 0$ 이면 $q(v)\ne 0$ 인 $v$ 가 있고, $v$ 를 첫 기저벡터로 잡아 완전제곱을 만들면 $q=a_1y_1^2+q'$ 이며 $q'$ 은 남은 $n-1$ 개 변수의 형식이다.

## Sylvester 관성법칙

$K=\mathbb R$ 에서, 대각화한 형식의 양수 계수 개수 $r$ 과 음수 계수 개수 $s$ 는 대각화 방법에 의존하지 않는다. 쌍 $(r,s)$ 를 부호수(signature)라 하고, 이것이 실 이차형식의 동치류를 완전히 가른다.[^1]

$s=0$ 이고 $r=n$ 이면 양정부호(positive definite)이고, 그 형식이 주는 쌍선형형식이 [내적](inner-product-spaces.md)이다.

## Hasse–Minkowski 정리

$\mathbb Q$ 위의 비퇴화 이차형식 $q$ 에 대해, $q$ 가 $\mathbb Q$ 에서 등방적인 것과 $\mathbb R$ 및 모든 $p$ 진체 $\mathbb Q_p$ 에서 등방적인 것은 동치다.[^2] 더 강하게, $\mathbb Q$ 위의 두 형식이 동치인 것과 $\mathbb R$ 과 모든 $\mathbb Q_p$ 에서 동치인 것이 동치다.

증명은 변수 개수로 나뉜다. 세 변수에서는 [이차 상호법칙](quadratic-reciprocity.md)이 Hilbert 기호(Hilbert symbol)의 곱 공식으로 쓰이고, 그 공식이 국소 조건들의 곱이 $1$ 임을 준다. 네 변수 이상은 세 변수의 경우로 떨어뜨린다.

## 제곱수의 합

- 두 제곱수: $n$ 이 $x^2+y^2$ 으로 표현되는 것과 $n$ 의 소인수분해에서 $4$ 로 나눈 나머지가 $3$ 인 소수의 지수가 모두 짝수인 것이 동치다.
- 세 제곱수: [Gauss 세 제곱수 정리](three-squares-theorem.md)에 따라 $n$ 이 $x^2+y^2+z^2$ 으로 표현되지 않는 것과 $n=4^{a}(8b+7)$ 꼴인 것이 동치다.[^1]
- 네 제곱수: [Lagrange 네 제곱수 정리](four-squares-theorem.md)에 따라 모든 음이 아닌 정수가 $x^2+y^2+z^2+w^2$ 으로 표현된다.

세 제곱수의 조건은 $p$ 진 조건을 그대로 옮긴 것이다. 네 제곱수에서는 제외되는 수가 없어 조건이 비어 있다.

## 유형수

판별식이 같은 정수 이차형식이 여러 동치류로 갈린다. 판별식 $D\lt 0$ 인 원시 [이진 이차형식](binary-quadratic-forms.md)의 동치류 개수를 그 판별식의 유형수(class number)라 하고, Gauss 의 합성(Gauss composition)이 그 류들에 군 구조를 준다.[^3] 유형수가 $1$ 이면 판별식만으로 형식이 정해지므로 표현되는 수가 소인수 조건으로 결정된다. 판별식 $-4$ 의 유형수가 $1$ 이고, 그래서 두 제곱수 정리가 위의 꼴로 적힌다.

# 활용

- 양정부호 정수 이차형식은 [격자](lattices.md)의 [Gram 행렬](gram-matrix.md)이고, 형식이 표현하는 수가 격자점의 노름이다. 형식의 동치가 격자의 동형이므로 양정부호 형식의 분류가 격자의 분류와 같다.
- 판별식 $D$ 의 이진형식 유형군이 이차체의 이데알 류군이므로, 소수가 어느 형식으로 표현되는지가 그 체에서 소수가 어떻게 분해되는지와 같다. [대수적 수체](algebraic-number-fields.md)의 류수 계산이 유형수 계산이다.
- 세 변수 이차형식의 등방성은 [사원수 대수](quaternion-algebras.md)가 쪼개지는지와 같다. [Brauer 군](brauer-groups.md)의 원소가 그 사원수 대수의 류이고, Hasse–Minkowski 의 국소-전역 원리가 Brauer 군의 [Hasse 원리](hasse-principle.md)다.
- 홀수 소수 $p$ 에 대해 $x^2\equiv a\pmod p$ 의 풀림은 한 변수 이차형식의 표현 문제다. 이차 상호법칙이 두 소수 사이의 풀림을 맞바꾼다.

[^1]: Jean-Pierre Serre, *A Course in Arithmetic*, Springer, 1973. 관성법칙은 4 장, 세 제곱수 정리와 네 제곱수 정리는 4 장과 5 장이다.
[^2]: Serre, 위의 책 4 장 3 절. Hilbert 기호의 곱 공식과 세 변수의 경우가 3 장에 있다.
[^3]: David A. Cox, *Primes of the Form x²+ny²*, 2판, Wiley, 2013, 1 장과 3 장. Gauss 의 합성, 유형군, 이데알 류군과의 동형이 여기 있다.

# 연관 문서

## 선수지식

- [내적 공간](inner-product-spaces.md)
- [p 진수](p-adic-numbers.md)

## 더 알아보기

### 형식의 분류

- [이진 이차형식](binary-quadratic-forms.md)
- [Clifford 대수](clifford-algebras.md)
- [Witt 환](witt-ring.md)
- [교차형식](intersection-form.md)
- [사원수 대수](quaternion-algebras.md)

### 유리수해의 존재

- [Hasse 원리](hasse-principle.md)
- [Lagrange 네 제곱수 정리](four-squares-theorem.md)

#number_theory #linear_algebra #algebra
