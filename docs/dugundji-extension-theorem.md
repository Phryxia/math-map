# Dugundji 확장 정리

# 개요

**Dugundji 확장 정리(Dugundji extension theorem)** 는 거리 공간의 닫힌 부분집합에서 정의된 연속사상이, 값을 볼록집합에 두는 한 공간 전체로 연속 확장된다는 정리다. 평면의 원 위에서 정의된 평면값 연속함수는 원판 안으로, 나아가 평면 전체로 연속 확장되고, 확장의 값은 원래 값들의 볼록껍질 안에 머문다.

[분리공리](separation-axioms.md)의 Tietze 확장 정리는 실숫값 함수를 확장한다. Dugundji 확장 정리는 거리 공간에서 그 값을 무한차원 벡터 공간의 볼록집합으로 넓히고, 확장을 단위분할로 직접 적는다.

# 직관

$A=\lbrace 0\rbrace\cup\lbrack 1,2\rbrack$ 를 실수직선의 닫힌집합으로 두고, $f(0)=u$, $\lbrack 1,2\rbrack$ 위에서 $f(t)=v(t)$ 인 연속사상을 생각하자. 값 $u$, $v(t)$ 는 함수 공간의 원소여도 된다. 구간 $(0,1)$ 의 점 $x$ 에서 값을 정하려면 $A$ 의 가까운 점들의 값을 섞으면 된다. $F(x)=(1-x)u+xv(1)$ 로 두면 $x\to 0$ 에서 $u$, $x\to 1$ 에서 $v(1)$ 로 연속이다.

일반적인 닫힌집합에서는 $A$ 밖의 점 $x$ 마다 반지름 $d(x,A)/2$ 인 열린 공을 잡는다. 이 공들은 $A$ 에 가까워질수록 작아지고, 각 공에 $A$ 의 가까운 점 하나를 대표로 붙인다. 공들에 붙은 단위분할로 대표점의 값을 섞으면, $A$ 에 다가갈수록 섞이는 대표점들이 그 점으로 모여 확장이 연속이 된다.

# 정의

$X$ 는 거리 공간, $A\subseteq X$ 는 닫힌집합, $E$ 는 국소볼록 위상 벡터 공간이다. 연속사상 $f:A\to E$ 에 대해 연속사상 $F:X\to E$ 가 $A$ 위에서 $f$ 와 같으면 $F$ 를 $f$ 의 **연속 확장(continuous extension)** 이라 한다. $f(A)$ 의 볼록껍질을 $\mathrm{conv}f(A)$ 로 쓴다.

# 성질

## Dugundji 확장 정리

정리(Dugundji)[^1]. 모든 연속사상 $f:A\to E$ 는 $F(X)\subseteq\mathrm{conv}f(A)$ 인 연속 확장 $F:X\to E$ 를 갖는다.

증명의 요지. $x\in X\setminus A$ 마다 공 $B(x,d(x,A)/2)$ 를 잡는다. 거리 공간은 파라콤팩트이므로 이 덮개를 세분하는 국소유한 열린 덮개 $\lbrace U_i\rbrace$ 와 그에 붙은 단위분할 $\lbrace\phi_i\rbrace$ 가 있다. 각 $U_i$ 에 $d(a_i,U_i)\lt 2d(U_i,A)$ 인 $a_i\in A$ 를 고른다. 다음으로 정의한다.

$$
F(x)=\begin{cases}f(x)&x\in A\cr\sum_i\phi_i(x)f(a_i)&x\notin A\end{cases}
$$

$A$ 밖에서는 국소적으로 유한한 볼록결합이므로 연속이다. $x_0\in A$ 근처의 $x$ 에서는 $\phi_i(x)\ne 0$ 인 $U_i$ 의 대표 $a_i$ 가 $x_0$ 에서 $d(x,x_0)$ 의 상수배 안에 있으므로, $f$ 의 연속성으로 $F(x)$ 가 $f(x_0)$ 에 가깝다.

## 선형 확장 작용소

위 식은 $f$ 에 대해 선형이다. 그래서 $A$ 위의 유계 연속함수 공간에서 $X$ 위의 유계 연속함수 공간으로 가는 노름 $1$ 인 선형 확장 작용소가 생긴다. Tietze 확장 정리의 증명은 근사를 되풀이하므로 이런 선형성을 주지 않는다.

## 절대 이웃 수축

볼록집합 $C\subseteq E$ 는 거리 공간의 닫힌 부분집합에서 오는 연속사상을 언제나 받아 확장되므로, 거리화 가능한 볼록집합은 절대 수축(absolute retract)이다. 특히 [Banach 공간](banach-spaces.md)과 그 볼록 부분집합은 절대 수축이다.

# 활용

- 고정점 정리. 볼록집합이 절대 수축이므로 콤팩트 볼록집합의 수축으로 [Schauder 고정점 정리](schauder-fixed-point.md)가 옮겨지고, 콤팩트 절대 수축이 고정점 성질을 갖는다는 것이 나온다. [Brouwer 고정점 정리](brouwer-fixed-point.md)를 무한차원으로 옮길 때 쓴다.
- 비선형 해석. 닫힌집합 위에서만 정의된 비선형 작용소를 전체 공간으로 연속 확장해 차수 이론과 변분법의 틀에 넣는다.
- 위상수학. 거리화 가능한 볼록집합이 절대 수축이라는 것으로, 무한차원 다양체와 함수 공간의 호모토피 유형을 계산한다.

[^1]: J. Dugundji, "An extension of Tietze's theorem", Pacific Journal of Mathematics 1 (1951), 353–367.

# 연관 문서

## 선수지식

- [분리공리](separation-axioms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#topology #functional_analysis #analysis
