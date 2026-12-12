# Shapley–Folkman 보조정리

# 개요

**Shapley–Folkman 보조정리(Shapley–Folkman lemma)** 는 볼록하지 않은 집합을 많이 더하면 그 합이 볼록 집합에 가까워진다는 정리다. 집합 $\lbrace 0,1\rbrace$ 은 구간이 아니지만, 세 번 더하면 $\lbrace 0,1,2,3\rbrace$ 이 되어 구간 $\lbrack 0,3\rbrack$ 의 어느 점에서든 거리 $1/2$ 안에 합의 점이 있다. 사람마다 물건을 통째로만 사는 시장처럼 개인 단위의 선택이 볼록하지 않은 문제를 많은 사람에 걸쳐 더할 때 이 차이가 문제가 된다.

이 보조정리는 합의 볼록 껍질(convex hull), 곧 합을 감싸는 가장 작은 볼록 집합의 점을 집합마다 한 점씩 고른 점의 합으로 쓰되, 원래 집합 밖의 점을 고르는 집합이 차원 수 이하라는 것을 보인다.

# 직관

$S_1=S_2=S_3=\lbrace 0,1\rbrace$ 이고 $x=1.7$ 이다. $x$ 는 구간 $\lbrack 0,3\rbrack$ 에 있고, 구간은 세 집합의 볼록 껍질 $\lbrack 0,1\rbrack$ 을 세 번 더한 것이다. $x$ 를 $\lbrack 0,1\rbrack$ 의 수 셋의 합으로 쓰는 방법은 많다. $0.6+0.6+0.5$ 처럼 셋 다 $0$ 도 $1$ 도 아니게 쓸 수도 있다.

큰 수부터 채우면 $1.7=1+0.7+0$ 이고, $0$ 이나 $1$ 이 아닌 수는 $0.7$ 하나뿐이다. 그 하나를 $1$ 로 올리면 $2$ 가 되어 $\lbrace 0,1,2,3\rbrace$ 의 점이고 $x$ 와의 거리는 $0.3$ 이다. 집합이 몇 개든 직선 위에서는 $0$ 도 $1$ 도 아닌 수를 하나로 줄일 수 있고, 그래서 합과 그 볼록 껍질의 거리가 $1/2$ 을 넘지 않는다.

# 정의

$A,B\subseteq\mathbb R^d$ 의 Minkowski 합(Minkowski sum)은 $A+B=\lbrace a+b: a\in A,\thinspace b\in B\rbrace$ 이다. 집합 $S$ 의 볼록 껍질을 $\mathrm{conv}(S)$ 로 쓴다. Minkowski 합과 볼록 껍질은 순서를 바꿀 수 있다.

$$
\mathrm{conv}(S_1+\cdots+S_n)=\mathrm{conv}(S_1)+\cdots+\mathrm{conv}(S_n)
$$

직관 절에서는 볼록 껍질 $\lbrack 0,3\rbrack$ 이 구간 $\lbrack 0,1\rbrack$ 셋의 Minkowski 합이다.

# 성질

## Shapley–Folkman 보조정리

정리(Shapley–Folkman)[^1]. $S_1,\dots,S_n\subseteq\mathbb R^d$ 이고 $x\in\mathrm{conv}(S_1+\cdots+S_n)$ 이면, $x=x_1+\cdots+x_n$ 이고 모든 $i$ 에서 $x_i\in\mathrm{conv}(S_i)$ 이며 $x_i\notin S_i$ 인 $i$ 가 많아야 $d$ 개인 $x_i$ 들이 존재한다.

증명의 요지. $x=\sum_i\sum_j\lambda_{ij}s_{ij}$ 로 쓴다. 여기서 $s_{ij}\in S_i$ 이고 $i$ 마다 $\sum_j\lambda_{ij}=1$, $\lambda_{ij}\ge 0$ 이다. $\mathbb R^{d+n}$ 의 벡터 $(s_{ij},e_i)$ 를 두면, $(x,1,\dots,1)$ 이 이 벡터들의 음이 아닌 결합이다.

[Helly 정리](helly-theorem.md) 문서의 Carathéodory 정리와 같은 논증을 원뿔에 적용하면 이 벡터들 가운데 많아야 $d+n$ 개만 양의 계수를 갖게 할 수 있다. 마지막 $n$ 좌표 때문에 $i$ 마다 양의 계수가 적어도 하나 있으므로, 양의 계수를 둘 이상 가진 $i$ 는 많아야 $d$ 개다. 양의 계수가 하나뿐인 $i$ 에서는 $x_i=s_{ij}\in S_i$ 다.

## 합과 볼록 껍질의 거리

집합 $S$ 를 포함하는 가장 작은 닫힌 공의 반지름을 $r(S)$ 라 한다.

정리(Shapley–Folkman–Starr)[^1]. $S_1,\dots,S_n\subseteq\mathbb R^d$ 가 유계이면 $\mathrm{conv}(S_1+\cdots+S_n)$ 의 모든 점에서 $S_1+\cdots+S_n$ 까지의 거리가 다음 이하다.

$$
\sqrt{\min(d,n)}\thinspace\max_ir(S_i)
$$

증명의 요지. 보조정리의 분해에서 $x_i\notin S_i$ 인 첨자 많아야 $d$ 개마다, 평균이 $x_i$ 이고 값이 $S_i$ 에 있는 확률변수 $y_i$ 를 서로 독립으로 잡는다. $S_i$ 의 최소 공의 중심을 $c_i$ 라 하면 다음이 나온다.

$$
E\lvert y_i-x_i\rvert^2=E\lvert y_i-c_i\rvert^2-\lvert x_i-c_i\rvert^2\le r(S_i)^2
$$

독립이므로 오차 합의 제곱 기댓값은 각 분산의 합이고 $d\max_ir(S_i)^2$ 이하다. 기댓값 이하인 값을 갖는 $y_i$ 들이 있다. 그 $y_i$ 들과 나머지 첨자의 $x_i$ 를 더한 점이 $S_1+\cdots+S_n$ 에 속하고 거리 조건을 만족한다.

직관 절에서 $r(\lbrace 0,1\rbrace)=1/2$, $d=1$ 이므로 거리는 $1/2$ 이하다. 평균 $\frac1n(S_1+\cdots+S_n)$ 과 그 볼록 껍질의 거리는 $\sqrt d\max_ir(S_i)/n$ 이하여서 $n$ 이 커지면 $0$ 으로 간다.

# 활용

- 볼록하지 않은 선호의 시장. 소비자마다 선호가 볼록하지 않으면 경쟁 균형이 없을 수 있다. Starr 는 이 보조정리로 소비자 수가 많을 때 각자 볼록 껍질로 바꾼 경제의 균형이 원래 경제의 근사 균형이 된다는 것을 보였다[^1].
- 분리 가능한 최적화의 쌍대 간극. 목적함수와 제약이 블록마다 따로 더해지는 문제에서 제약이 $m$ 개이면, [Lagrange 쌍대성](lagrange-duality.md)의 쌍대 간극은 블록 수와 상관없이 많아야 $m+1$ 개 블록의 비볼록성으로 유계다[^2]. 블록이 많은 문제에서 볼록 완화의 해가 원래 문제의 거의 최적해가 되는 근거다.
- 정수 해의 반올림. 직관 절처럼 볼록 완화의 해를 분해하면 정수가 아닌 성분이 제약 수 이하로 남고, 그 성분만 반올림한다.

[^1]: R. M. Starr, "Quasi-equilibria in markets with non-convex preferences", Econometrica 37 (1969), 25–38, https://doi.org/10.2307/1909201. Shapley 와 Folkman 의 보조정리가 이 논문에서 처음 출판되었다.
[^2]: J.-P. Aubin, I. Ekeland, "Estimates of the duality gap in nonconvex optimization", Mathematics of Operations Research 1 (1976), 225–245, https://doi.org/10.1287/moor.1.3.225

# 연관 문서

## 선수지식

- [Helly 정리](helly-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics #analysis
