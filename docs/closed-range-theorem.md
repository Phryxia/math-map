# 닫힌 치역 정리

# 개요

**닫힌 치역 정리(closed range theorem)** 는 무한차원 공간의 선형방정식 $Tx=y$ 가 언제 풀리는지를 쌍대 쪽의 조건으로 판정하는 정리다. 유한차원에서 $Ax=y$ 는 $y$ 가 $A^{\mathsf T}$ 의 핵에 있는 모든 벡터와 직교하면 풀리지만, 무한차원에서는 이 조건을 만족해도 해가 없을 수 있다. 닫힌 치역 정리는 $T$ 의 치역이 닫혀 있으면 유한차원과 같은 직교 조건이 성립함을 보이고, 치역이 닫혀 있는지를 쌍대작용소로 판정한다.

# 직관

유한차원에서 $Ax=b$ 가 풀리는 것은 $A^{\top}y=0$ 인 모든 $y$ 에서 $\langle b,y\rangle=0$ 인 것과 같다. $\mathbb R^3$ 의 $A=\mathrm{diag}(1,1,0)$ 과 $b=(1,2,0)$ 으로 확인하면 $A^{\top}y=0$ 의 해는 $y=(0,0,t)$ 이고 $\langle b,y\rangle=0$ 이며 실제로 $x=(1,2,0)$ 이 해다. 풀리는지 알려면 쌍대 쪽 방정식의 해와 직교하는지만 보면 된다.

무한차원 [Banach 공간](banach-spaces.md) $\ell^2$ 에서 다음 대각 작용소로 같은 확인을 해 본다.

$$
T(x_1,x_2,x_3,\dots)=(x_1,x_2/2,x_3/3,\dots)
$$

$T$ 는 자기수반이고 단사이므로 $\ker T^\ast=0$ 이고, 모든 $b\in\ell^2$ 가 직교조건을 만족한다. 그런데 $b=(1,1/2,1/3,\dots)$ 는 $\ell^2$ 에 들지만 $Tx=b$ 를 풀면 $x_n/n=1/n$ 에서 $x_n=1$ 이고 이 수열은 $\ell^2$ 에 없다. 직교조건을 만족하면서 풀리지 않는다.

직교조건이 가리키는 집합은 치역의 폐포다. $T$ 의 치역은 유한 수열을 모두 포함하므로 조밀하고, 위 $b$ 가 치역에 없으므로 닫혀 있지 않다. 폐포와 치역이 다른 만큼 직교조건이 가해성보다 약하다. 치역이 닫혀 있으면 두 집합이 같아져 유한차원과 같은 직교조건이 가해성의 판정이 된다.

# 정의

## 쌍대작용소

$X^\ast$, $Y^\ast$ 가 [쌍대 공간](dual-space.md)일 때 $T\in\mathcal B(X,Y)$ 의 **쌍대작용소(dual operator)** $T^\ast:Y^\ast\to X^\ast$ 는 합성으로 정의한다. 곧 $g\in Y^\ast$ 마다 다음 식으로 둔다.

$$
T^\ast g=g\circ T
$$

- $\mathbb R^3$ 에서 $g(y)=\langle y,w\rangle$ 로 범함수를 벡터 $w$ 와 같이 보면 $(T^\ast g)(x)=\langle Ax,w\rangle=\langle x,A^{\top}w\rangle$ 이므로 $T^\ast$ 는 $A^{\top}$ 이다.
- 직관 절의 $\ell^2$ 대각 작용소에서도 같은 방식으로 $T^\ast=T$ 다.

## 소멸자

부분공간 $M\subseteq X$ 와 $N\subseteq X^\ast$ 의 **소멸자(annihilator)** 는 다음 두 집합이다.

$$
\begin{gathered}
M^\perp=\lbrace f\in X^\ast:f(x)=0\rbrace \cr
{}^\perp N=\lbrace x\in X:f(x)=0\rbrace
\end{gathered}
$$

첫째 집합의 조건은 모든 $x\in M$ 에서, 둘째 집합의 조건은 모든 $f\in N$ 에서 성립해야 한다.

- 직관 절의 $A=\mathrm{diag}(1,1,0)$ 에서 $\ker A^{\top}$ 는 $(0,0,t)$ 들이고, ${}^\perp(\ker A^{\top})$ 는 셋째 좌표가 $0$ 인 벡터 전체로 $A$ 의 치역과 같다.

# 성질

## 쌍대작용소와 소멸자의 성질

$\Vert T^\ast\Vert=\Vert T\Vert$ 다. $M^\perp$ 와 ${}^\perp N$ 은 노름으로 닫혀 있다. $M$ 이 닫힌 부분공간이면 ${}^\perp(M^\perp)=M$ 이고, 이 등식은 [Hahn–Banach 정리](hahn-banach-theorem.md)의 분리정리에서 유도된다.

## 닫힌 치역 정리

$X,Y$ 가 Banach 공간이고 $T\in\mathcal B(X,Y)$ 이면 아래 네 조건은 서로 동치다[^1].

- $\mathrm{ran}\thinspace T$ 가 닫혀 있다.
- $\mathrm{ran}\thinspace T^\ast$ 가 닫혀 있다.
- $\mathrm{ran}\thinspace T={}^\perp(\ker T^\ast)$ 다.
- $\mathrm{ran}\thinspace T^\ast=(\ker T)^\perp$ 다.

증명은 $\mathrm{ran}\thinspace T\subseteq{}^\perp(\ker T^\ast)$ 가 정의에서 바로 나온다는 데서 시작한다. 오른쪽이 닫힌 부분공간이므로 치역의 폐포도 거기에 들어간다. 반대 포함은 치역의 폐포가 ${}^\perp(\ker T^\ast)$ 와 같다는 것으로, 닫힌 부분공간과 그 소멸자의 소멸자가 일치한다는 성질이다. 치역이 닫혀 있으면 폐포가 치역이므로 셋째 등식을 얻는다. 쌍대 쪽 등식은 몫사상 $X/\ker T\to\mathrm{ran}\thinspace T$ 가 전단사 유계작용소이고, 치역이 닫혀 있어 Banach 공간이므로 [열린 사상 정리](open-mapping-theorem.md)가 그 역의 유계성을 주는 데서 나온다.

## 하한 유계성

$\mathrm{ran}\thinspace T$ 가 닫혀 있는 것과 다음 상수가 양수인 것은 동치다.

$$
\gamma(T)=\inf\lbrace\Vert Tx\Vert:\mathrm{dist}(x,\ker T)=1\rbrace
$$

$\gamma(T)\gt 0$ 이면 $Tx=y$ 의 해를 $\Vert x\Vert\le C\Vert y\Vert$ 로 통제할 수 있다. 선험적 부등식(a priori estimate)을 존재 정리로 바꾸는 논증이 이 형태를 쓴다.

## 전사와 단사의 쌍대 판정

- $T$ 가 전사인 것과 $T^\ast$ 가 단사이고 $\mathrm{ran}\thinspace T^\ast$ 가 닫혀 있는 것은 동치다.
- $T$ 의 치역이 조밀한 것과 $T^\ast$ 가 단사인 것은 동치다.
- $T$ 가 단사이고 치역이 닫혀 있는 것과 $T^\ast$ 가 전사인 것은 동치다.

가운데 항목은 치역의 닫힘을 가정하지 않으므로 직관 절의 대각 작용소에도 적용된다. 그 작용소의 쌍대는 단사이고 치역은 조밀하지만 닫혀 있지 않다.

# 활용

- [Fredholm 작용소](fredholm-operators.md)는 핵과 여핵(cokernel)이 유한차원인 작용소이고, 여핵이 유한차원이면 치역이 닫혀 있다. 지표 $\dim\ker T-\dim\ker T^\ast$ 를 쌍대 쪽 핵으로 적는 것이 이 정리의 셋째 등식이다.
- 타원형 편미분방정식의 가해성 판정은 약형식(weak formulation)의 작용소에 이 정리를 적용해, 자료가 동차 수반문제의 해 전체와 직교할 때 해가 있다는 꼴로 쓴다.
- 열린 사상 정리의 따름정리인 유계 역작용소 정리(bounded inverse theorem)는 $\ker T=0$ 이고 치역이 닫힌 경우의 하한 유계성과 같은 내용이다.

[^1]: Walter Rudin, *Functional Analysis*, 2nd ed., McGraw-Hill, 1991, 정리 4.14 와 4.15.

# 연관 문서

## 선수지식

- [열린 사상 정리](open-mapping-theorem.md)
- [쌍대 공간](dual-space.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #analysis #linear_algebra #theorem
