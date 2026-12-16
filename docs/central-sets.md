# 중심 집합

# 개요

**중심 집합(central set)** 은 자연수를 유한 개 색으로 칠했을 때 어느 한 색 안에서 덧셈 구조를 여러 가지 한꺼번에 찾게 해 주는 집합이다. 자연수를 두 색으로 칠하면 [van der Waerden 정리](van-der-waerden-theorem.md)는 긴 등차수열이 있는 색을, [Hindman 정리](hindman-theorem.md)는 유한합 집합이 있는 색을 하나씩 주지만, 두 정리가 같은 색을 준다는 보장은 각 정리만으로는 없다. 중심 집합은 이 두 구조와 분할 정칙인 선형 방정식계의 해를 모두 담고, 색칠마다 한 색이 중심 집합이므로 그 한 색에서 이 구조들이 함께 나온다.

# 직관

Hindman 정리의 증명은 멱등 초필터 $p$ 를 잡고 $p$ 에 든 색을 고른다. 그 색에서 유한합 집합을 찾는 데 쓴 것은 $p+p=p$ 하나뿐이다. 같은 색에 등차수열도 있게 하려면 $p$ 에 조건을 더 걸어야 한다.

먼저 멱등 초필터가 어떤 집합을 담는지 본다. 홀수 전체는 유한합 집합을 담지 못한다. 홀수 두 개의 합이 짝수이기 때문이다. 증명의 재귀는 $p$ 에 든 집합마다 유한합 집합을 찾으므로, 멱등 초필터는 홀수 전체를 담지 않고 짝수 전체를 담는다.

같은 이유로 $m$ 으로 나눈 나머지가 $r\ne 0$ 인 수들은 원소 $m$ 개의 합이 나머지 $0$ 이 되어 유한합 집합을 담지 못하고, 멱등 초필터는 $m$ 의 배수 전체를 담는다.

$m$ 의 배수 전체는 등차수열도 담지만, 멱등 초필터에 든 집합이 모두 그런 것은 아니다. $10$ 의 거듭제곱들의 유한합 집합은 십진 숫자가 $0$ 과 $1$ 뿐인 수들이다. 이런 수 $a,c$ 에 대해 $a+c$ 를 숫자별로 더하면 올림이 없으므로, $a+c=2b$ 이려면 $a$ 와 $c$ 의 숫자가 모든 위치에서 같아야 하고 세 항 등차수열이 없다. 그런데 유한합 집합마다 그것을 담는 멱등 초필터가 있다[^3].

멱등이라는 조건만으로는 등차수열이 나오지 않으므로 초필터를 더 좁혀야 한다. Furstenberg 는 동역학계의 되돌이를 써서, 그리고 Bergelson 과 Hindman 은 이것을 $\beta\mathbb N$ 의 가장 작은 아이디얼에 든 멱등원으로 옮겨서 조건을 찾았다[^1][^2].

# 정의

## 가장 작은 아이디얼

$(\beta\mathbb N,+)$ 의 부분집합 $L$ 이 공집합이 아니고 $\beta\mathbb N+L\subseteq L$ 이면 **왼쪽 아이디얼(left ideal)** 이라 하고, 양쪽에서 이 조건을 만족하면 아이디얼이라 한다. 콤팩트 오른쪽 위상 반군에는 가장 작은 아이디얼 $K(\beta\mathbb N)$ 이 존재하고, 이것은 극소 왼쪽 아이디얼(minimal left ideal) 전체의 합집합이다[^3]. 극소 왼쪽 아이디얼은 닫힌 부분반군이므로 Hindman 정리 문서의 Ellis 멱등원 정리로 멱등원을 가진다.

$K(\beta\mathbb N)$ 에 든 멱등 초필터를 **극소 멱등원(minimal idempotent)** 이라 한다.

## 중심 집합

$A\subseteq\mathbb N$ 가 어떤 극소 멱등원 $p$ 에 들면 $A$ 를 **중심 집합** 이라 한다[^2]. 직관 절의 논법은 극소 멱등원에도 그대로 적용되므로 $m$ 의 배수 전체는 중심 집합이고 홀수 전체는 중심 집합이 아니다.

## 동역학적 정의

Furstenberg 의 원래 정의는 동역학계로 쓴다. 콤팩트 거리공간 $X$ 와 연속사상 $T:X\to X$, 점 $x,y\in X$ 와 $y$ 의 근방 $U$ 가 있어 다음 두 조건이 성립하면 $A=\lbrace n:T^nx\in U\rbrace$ 를 중심 집합이라 한다[^1].

- $y$ 는 균등 되돌이점(uniformly recurrent point)이다. $y$ 의 모든 근방 $V$ 에 대해 $\lbrace n:T^ny\in V\rbrace$ 의 이웃한 원소 사이 간격이 유계다.
- $x$ 와 $y$ 는 근접(proximal)한다. $\inf_n d(T^nx,T^ny)=0$ 이다.

Bergelson 과 Hindman 은 두 정의가 같은 집합족을 준다는 것을 보였다[^2].

# 성질

## 분할 정칙성

$A$ 가 중심 집합이고 $A=A_1\cup\dots\cup A_r$ 이면 어떤 $A_i$ 가 중심 집합이다. $A$ 를 담는 극소 멱등원 $p$ 는 초필터이므로 $A_i$ 가운데 하나를 담는다. $\mathbb N$ 자신이 중심 집합이므로, $\mathbb N$ 을 유한 개 색으로 칠하면 한 색이 중심 집합이다.

## 중심 집합 정리

정리(중심 집합 정리, central sets theorem). $A$ 가 중심 집합이고 $l=1,\dots,k$ 마다 정수 수열 $y_{l,1},y_{l,2},\dots$ 가 주어졌다고 하자. 그러면 $\mathbb N$ 의 수열 $(a_n)$ 과 $\max H_n\lt\min H_{n+1}$ 을 만족하는 공집합이 아닌 유한집합 $H_n\subseteq\mathbb N$ 이 존재한다. 이들은 모든 $l$ 과 공집합이 아닌 모든 유한집합 $F\subseteq\mathbb N$ 에 대해 다음 수가 $A$ 에 들게 한다[^1][^3]. 바깥 합은 $n\in F$ 에, 안쪽 합은 $t\in H_n$ 에 걸친다.

$$
\sum\Bigl(a_n+\sum y_{l,t}\Bigr)
$$

증명은 Hindman 정리의 증명과 같은 재귀다. 극소 멱등원 $p$ 에 대해 $A^\star\in p$ 를 잡는다. 단계마다 $a_n$ 과 $H_n$ 을 골라, $a_n$ 에 $t\in H_n$ 인 $y_{l,t}$ 를 모두 더한 $k$ 개의 수가 모두 $A^\star$ 안에서 다음 단계의 집합에 들게 한다. 이 선택이 가능하다는 것이 $p$ 가 $K(\beta\mathbb N)$ 에 든다는 조건에서 나온다.

## 따름정리

- 유한합 집합. $k=1$ 이고 $y_{1,n}=0$ 이면 $\mathrm{FS}(\lbrace a_n\rbrace)\subseteq A$ 다. 중심 집합은 Hindman 정리의 결론을 담는다.
- 등차수열. $y_{l,n}=l-1$ 로 두고 $F=\lbrace 1\rbrace$ 를 보면, $d=\lvert H_1\rvert$ 에 대해 $a_1,\thinspace a_1+d,\dots,\thinspace a_1+(k-1)d$ 가 $A$ 에 든다. 중심 집합은 모든 길이의 등차수열을 담고, 분할 정칙성과 합치면 van der Waerden 정리가 나온다.
- 선형 방정식계. 열 조건(columns condition)을 만족하는 동차 선형 방정식계는 모든 중심 집합 안에 해를 가진다[^1]. 분할 정칙성과 합치면 [Rado 정리](rado-theorem.md)의 한 방향이 나온다.

세 결론이 모두 같은 중심 집합 안에서 성립하므로, 색칠마다 한 색이 세 구조를 함께 담는다.

# 활용

- 분할 정칙 방정식의 조합. 서로 다른 Rado 방정식계의 해와 유한합 집합을 한 색 안에서 동시에 찾는 문제를 중심 집합 하나로 처리한다. 중심 집합 정리의 수열 $y_{l,n}$ 을 방정식계마다 맞게 고른다.
- 다차원 판. 같은 정의와 정리가 $(\mathbb N^d,+)$ 과 가환 반군 일반에서 성립하고, $\mathbb N^d$ 의 중심 집합에서 다차원 van der Waerden 정리(Gallai 정리)가 나온다[^3].
- 곱셈 구조. $(\mathbb N,\cdot)$ 의 극소 멱등원으로 곱셈의 중심 집합을 정의하고, 덧셈과 곱셈에 대해 동시에 중심인 집합으로 한 색 안에서 $x+y$ 와 $xy$ 꼴의 구조를 함께 찾는다[^3].

[^1]: H. Furstenberg, *Recurrence in Ergodic Theory and Combinatorial Number Theory*, Princeton University Press, 1981, 8 장.
[^2]: V. Bergelson, N. Hindman, "Nonmetrizable topological dynamics and Ramsey theory", *Transactions of the American Mathematical Society* 320 (1990), 293–320.
[^3]: N. Hindman, D. Strauss, *Algebra in the Stone–Čech Compactification*, 2nd ed., de Gruyter, 2012, 2 장과 14 장.

# 연관 문서

## 선수지식

- [Hindman 정리](hindman-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #topology #number_theory
