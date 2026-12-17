# Moore–Penrose 의사역행렬

# 개요

**Moore–Penrose 의사역행렬(Moore–Penrose pseudoinverse)** 은 정사각이 아니거나 가역이 아닌 행렬에도 역행렬 노릇을 하도록 정한 행렬이다. 한 양을 세 번 재어 $1$, $2$, $4$ 를 얻으면 방정식 $x=1$, $x=2$, $x=4$ 를 동시에 만족하는 $x$ 는 없고, 미지수가 둘인 방정식 $x+y=2$ 하나는 해가 무수히 많다. 의사역행렬은 첫 경우에는 오차의 제곱합이 가장 작은 $x$ 를, 둘째 경우에는 해 가운데 길이가 가장 짧은 것을 행렬 곱셈 한 번으로 내놓는다.

# 직관

세 번 잰 값을 방정식 $Ax=b$ 로 쓰면 $A$ 와 $b$ 는 다음 두 행렬이다.

$$
\begin{gathered}
A=\begin{pmatrix}1\cr 1\cr 1\end{pmatrix}\cr
b=\begin{pmatrix}1\cr 2\cr 4\end{pmatrix}
\end{gathered}
$$

해가 없으므로 오차의 제곱합 $(x-1)^2+(x-2)^2+(x-4)^2$ 을 가장 작게 하는 $x$ 를 찾는다. $x$ 로 미분해 $0$ 으로 두면 $3x=7$ 이므로 $x=7/3$ 이고, 세 값의 평균이다. 이 계산은 $A^{\mathsf T}Ax=A^{\mathsf T}b$ 를 푼 것이므로 $x=(A^{\mathsf T}A)^{-1}A^{\mathsf T}b$ 이고, $b$ 에 곱하는 행렬은 $(1,1,1)/3$ 이다.

방정식 $x+y=2$ 는 $A=(1,1)$ 인 $1\times 2$ 행렬이라 $A^{\mathsf T}A$ 가 가역이 아니고 위 공식을 쓸 수 없다. 해 $(x,y)$ 는 직선 $x+y=2$ 위의 모든 점이고, 그 가운데 원점에서 가장 가까운 점은 직선에 수선을 내린 발 $(1,1)$ 이다. $b=2$ 에 행렬 $(1,1)^{\mathsf T}/2$ 를 곱하면 $(1,1)$ 이 나온다. 두 경우의 행렬 $(1,1,1)/3$ 과 $(1,1)^{\mathsf T}/2$ 가 각각 $A$ 의 의사역행렬이다.

# 정의

## Penrose 조건

$m\times n$ 실행렬 $A$ 의 **Moore–Penrose 의사역행렬** 은 다음 네 등식을 만족하는 $n\times m$ 행렬 $X$ 이고, $A^{+}$ 로 적는다[^1].

$$
\begin{gathered}
AXA=A\cr
XAX=X\cr
(AX)^{\mathsf T}=AX\cr
(XA)^{\mathsf T}=XA
\end{gathered}
$$

네 조건을 **Penrose 조건(Penrose conditions)** 이라 한다. $A$ 가 가역이면 $X=A^{-1}$ 이 네 조건을 만족한다.

직관 절의 $A=(1,1,1)^{\mathsf T}$ 와 $X=(1,1,1)/3$ 에서 $XA=1$ 이고 $AX$ 는 모든 성분이 $1/3$ 인 $3\times3$ 행렬이다. 둘 다 대칭이고, $AXA=A\cdot1=A$, $XAX=1\cdot X=X$ 이므로 네 조건이 성립한다.

## 특이값 분해로 쓴 꼴

$A$ 의 [특이값 분해](singular-value-decomposition.md)를 $A=U\Sigma V^{\mathsf T}$ 라 한다. $\Sigma^{+}$ 를 $\Sigma$ 의 $0$ 이 아닌 대각성분을 역수로 바꾸고 전치한 $n\times m$ 행렬로 두면 다음 행렬이 Penrose 조건을 만족한다.

$$
A^{+}=V\Sigma^{+}U^{\mathsf T}
$$

$A=(1,1)$ 은 특이값이 $\sqrt2$ 하나이고 $U=(1)$, $V$ 의 첫 열이 $(1,1)^{\mathsf T}/\sqrt2$ 이므로 다음 등식이 나온다.

$$
A^{+}=\frac1{\sqrt2}\cdot\frac1{\sqrt2}(1,1)^{\mathsf T}=\frac12(1,1)^{\mathsf T}
$$

# 성질

## 존재와 유일성

모든 실행렬은 의사역행렬을 정확히 하나 가진다[^1]. 존재는 특이값 분해로 쓴 꼴이 준다. $X$ 와 $Y$ 가 둘 다 Penrose 조건을 만족하면 조건을 번갈아 써서 다음 두 등식을 얻는다.

$$
\begin{gathered}
X=XAX=X(AX)^{\mathsf T}=XX^{\mathsf T}(AYA)^{\mathsf T}=X(AX)^{\mathsf T}(AY)^{\mathsf T}=XAXAY=XAY\cr
Y=YAY=(YA)^{\mathsf T}Y=(AXA)^{\mathsf T}Y^{\mathsf T}Y=(XA)^{\mathsf T}(YA)^{\mathsf T}Y=XAYAY=XAY
\end{gathered}
$$

따라서 $X=Y$ 다.

## 정사영

$AA^{+}$ 는 $A$ 의 열공간 위로 내리는 정사영이고, $A^{+}A$ 는 $A$ 의 행공간 위로 내리는 정사영이다. 두 행렬은 조건 셋째와 넷째로 대칭이고, 조건 첫째와 둘째로 제곱해도 그대로다. 직관 절의 첫 예에서 $AA^{+}$ 는 모든 성분이 $1/3$ 인 행렬이라 $b$ 를 $(1,1,1)$ 방향으로 사영하고, $AA^{+}b=(7/3,7/3,7/3)$ 이다.

## 최소제곱 최소노름해

$x^{\star}=A^{+}b$ 는 $\Vert Ax-b\Vert$ 를 가장 작게 하는 $x$ 가운데 $\Vert x\Vert$ 가 가장 작은 것이다[^1].

증명은 잔차를 다음 두 항으로 가르는 데서 시작한다.

$$
Ax-b=(Ax-AA^{+}b)+(AA^{+}b-b)
$$

앞 항은 열공간에, 뒤 항은 그 직교여공간에 있다. 따라서 $\Vert Ax-b\Vert$ 가 가장 작은 것은 $Ax=AA^{+}b$ 일 때이고, 그런 $x$ 는 $Az=0$ 인 $z$ 로 $A^{+}b+z$ 꼴이다.

조건 둘째로 $A^{+}b$ 는 정사영 $A^{+}A$ 의 상, 곧 행공간에 있다. 행공간은 $A$ 의 핵과 직교하므로 다음 값은 $z=0$ 일 때 가장 작다.

$$
\Vert A^{+}b+z\Vert^2=\Vert A^{+}b\Vert^2+\Vert z\Vert^2
$$

## 계수가 꽉 찬 경우

$A$ 의 열이 일차독립이면 $A^{\mathsf T}A$ 가 가역이고, 행이 일차독립이면 $AA^{\mathsf T}$ 가 가역이다. 각각에서 다음 등식이 성립한다.

$$
\begin{gathered}
A^{+}=(A^{\mathsf T}A)^{-1}A^{\mathsf T}\cr
A^{+}=A^{\mathsf T}(AA^{\mathsf T})^{-1}
\end{gathered}
$$

직관 절의 첫 예가 앞의 꼴이고, $A=(1,1)$ 은 $AA^{\mathsf T}=2$ 라서 뒤의 꼴로 $(1,1)^{\mathsf T}/2$ 가 나온다.

## 불연속성

의사역행렬은 행렬의 계수가 바뀌는 곳에서 연속이 아니다. $A_\varepsilon=\mathrm{diag}(1,\varepsilon)$ 은 $\varepsilon\ne0$ 이면 $A_\varepsilon^{+}=\mathrm{diag}(1,1/\varepsilon)$ 이고 $\varepsilon\to0$ 에서 발산하지만, $A_0^{+}=\mathrm{diag}(1,0)$ 이다. 그래서 측정 잡음이 작은 특이값에 섞이면 $A^{+}b$ 가 크게 흔들리고, 작은 특이값을 버리거나 벌점을 더해 계산한다.

# 활용

- [선형회귀](linear-regression.md)의 최소제곱 추정에서 설계행렬 $X$ 의 열이 일차종속이면 정규방정식의 해가 하나가 아니고, $X^{+}y$ 가 그 가운데 노름이 가장 작은 계수를 준다.
- [정칙화](regularization.md)의 능형회귀 계수 $(X^{\mathsf T}X+\lambda I)^{-1}X^{\mathsf T}y$ 는 $\lambda\to0^{+}$ 에서 $X^{+}y$ 로 수렴한다. 불연속성 절의 흔들림을 $\lambda\gt 0$ 으로 막는 것이다.
- [그래프 Laplacian](graph-laplacian.md) $L$ 은 상수 벡터를 핵으로 가져 가역이 아니다. [유효저항](effective-resistance.md)은 $L^{+}$ 의 성분으로 계산된다.
- [무작위 특이값 분해](randomized-svd.md)처럼 저계수 근사를 구하는 방법은 작은 행렬의 의사역행렬로 근사의 계수를 맞춘다.

[^1]: R. Penrose, "A generalized inverse for matrices", *Proceedings of the Cambridge Philosophical Society* 51 (1955), 406–413.

# 연관 문서

## 선수지식

- [특이값 분해](singular-value-decomposition.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #statistics #optimization
