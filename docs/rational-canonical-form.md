# 유리 표준형

# 개요

**유리 표준형(rational canonical form)** 은 체 $k$ 위의 정사각행렬을 동반행렬 블록의 직합까지 옮긴 꼴이다. 첫 행이 $(0,-1)$, 둘째 행이 $(1,0)$ 인 유리수 성분 [행렬](matrices.md)은 특성다항식 $x^2+1$ 의 근이 유리수에 없어서, 대각 성분에 고윳값을 적는 [Jordan 표준형](jordan-canonical-form.md)으로 쓸 수 없다. 벡터 하나에 행렬을 거듭 곱해 기저를 만들고 그 벡터들 사이의 일차 관계의 계수를 마지막 열에 적으면, 근을 찾지 않고 행렬이 단순한 블록들로 적힌다.

# 직관

$\mathbb Q$ 위에서 다음 행렬 $A$ 를 대각화하려 한다.

$$
A=\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}
$$

특성다항식은 $x^2+1$ 이고 $\mathbb Q$ 에는 그 근이 없다. 고윳값이 없으니 고유벡터도 없고, 대각행렬이든 Jordan 블록이든 대각 성분에 적을 값이 없다.

고윳값을 쓰지 않고 기저를 잡아 본다. $v=(1,0)$ 으로 두면 $Av=(0,1)$ 이고 두 벡터가 $\mathbb Q^2$ 의 기저다. $A(Av)=A^2v=-v$ 이므로 이 기저에서 $A$ 의 행렬은 첫째 열이 $(0,1)$, 둘째 열이 $(-1,0)$ 이어서 $A$ 와 같다. 둘째 열의 성분 $-1,0$ 은 $A^2v+v=0$ 이라는 관계, 곧 $x^2+1$ 의 계수에서 그대로 나왔다.

$v,Av,A^2v,\dots$ 를 처음 일차종속이 생길 때까지 늘어놓으면 그 종속 관계가 $v$ 를 없애는 가장 낮은 차수의 다항식(최고차 계수 $1$)을 주고, 그 계수를 마지막 열에 적은 행렬이 블록 하나가 된다. 계수는 $k$ 안에 있으므로 근을 찾을 필요가 없다. 공간을 이런 블록들로 쪼갠 꼴이 유리 표준형이다.

# 정의

최고차 계수가 $1$ 인 $n$ 차 다항식을 다음 꼴로 쓴다.

$$
f(x)=x^n+c_{n-1}x^{n-1}+\cdots+c_1x+c_0
$$

$f$ 의 **동반행렬(companion matrix)** 은 다음 $n\times n$ 행렬이다.

$$
C(f)=\begin{pmatrix}0&0&\cdots&0&-c_0\cr 1&0&\cdots&0&-c_1\cr 0&1&\cdots&0&-c_2\cr \vdots&\vdots&\ddots&\vdots&\vdots\cr 0&0&\cdots&1&-c_{n-1}\end{pmatrix}
$$

대각 바로 아래가 모두 1 이고 마지막 열이 $f$ 의 계수를 부호 바꾸어 놓은 것이며 나머지는 0 이다. 직관 절의 $A$ 는 $C(x^2+1)$ 이고, $C(x-2)$ 는 $1\times1$ 행렬 $(2)$ 다. $(x-1)^2=x^2-2x+1$ 이므로 그 동반행렬은 다음 행렬이다.

$$
C((x-1)^2)=\begin{pmatrix}0&-1\cr 1&2\end{pmatrix}
$$

$V$ 를 $k$ 위의 유한차원 [벡터 공간](vector-spaces.md), $T\colon V\to V$ 를 [선형사상](linear-maps.md)이라 하자. 어떤 기저에서 $T$ 의 행렬이 다음 블록대각 행렬이 될 때, 이 행렬을 $T$ 의 **유리 표준형(rational canonical form)** 이라 한다.

$$
C(d_1)\oplus C(d_2)\oplus\cdots\oplus C(d_k)
$$

여기서 $d_1,\dots,d_k$ 는 최고차 계수가 $1$ 이고 차수가 $1$ 이상인 다항식이며, 각 $d_i$ 가 다음 $d_{i+1}$ 을 나눈다. 이 $d_i$ 를 $T$ 의 **불변인자(invariant factors)** 라 한다. 유리 표준형을 Frobenius 표준형(Frobenius normal form)이라고도 한다.

직관 절의 $A$ 는 불변인자가 $x^2+1$ 하나이고 유리 표준형이 $C(x^2+1)$ 이다. $\mathbb Q^2$ 에서 $2I$ 는 $d_1=d_2=x-2$ 이고 유리 표준형이 $C(x-2)\oplus C(x-2)=2I$ 다.

# 성질

## 존재와 유일성

*정리.* $k$ 가 체이고 $V$ 가 $k$ 위의 유한차원 벡터 공간이면, 각 선형사상 $T\colon V\to V$ 에 대해 유리 표준형을 주는 기저가 존재하고 불변인자의 열 $d_1,\dots,d_k$ 는 유일하다[^1].

증명은 $x\cdot v=Tv$ 로 $V$ 에 $k\lbrack x\rbrack$ [가군](modules.md) 구조를 주는 데서 시작한다. $\dim V$ 가 유한하므로 $V$ 는 유한생성 비틀림 가군이다. 그러면 [PID 위의 유한생성 가군](finitely-generated-modules.md)(principal ideal domain, PID)의 불변인자 분해가 다음 동형을 준다.

$$
V\cong k\lbrack x\rbrack/(d_1)\oplus\cdots\oplus k\lbrack x\rbrack/(d_k)
$$

$k\lbrack x\rbrack/(d)$ 에서 기저 $1,x,\dots,x^{\deg d-1}$ 을 잡으면 $x$ 를 곱하는 사상의 행렬이 $C(d)$ 다. 구조정리의 유일성이 불변인자의 유일성이다.

## 특성다항식과 최소다항식

| 불변량 | 불변인자로 |
| --- | --- |
| 특성다항식 | $d_1d_2\cdots d_k$ |
| 최소다항식 | $d_k$ |

블록 $C(d)$ 의 특성다항식과 최소다항식은 둘 다 $d$ 다. 최소다항식이 특성다항식을 나누므로 Cayley–Hamilton 정리가 따라 나온다. 불변인자가 하나뿐인 경우, 곧 최소다항식과 특성다항식이 같은 행렬을 순환(cyclic) 행렬이라 하고, 이때 유리 표준형은 동반행렬 하나다.

## 체 확대에 대한 불변성

*정리.* $K\supseteq k$ 가 체 확대이고 $A,B\in M_n(k)$ 가 $M_n(K)$ 에서 유사하면 $M_n(k)$ 에서도 유사하다[^2].

증명은 $xI-A$ 를 $k\lbrack x\rbrack$ 위의 행렬로 보고 [Smith 표준형](smith-normal-form.md)으로 옮기는 데서 시작한다. 그러면 대각 성분이 $A$ 의 불변인자다. $d_1\cdots d_i$ 는 $xI-A$ 의 $i$ 차 [소행렬식](determinants.md)들의 최대공약수와 일치하고, 이 최대공약수 계산은 $k\lbrack x\rbrack$ 안에서 끝난다. 따라서 $K$ 로 올려 계산해도 같은 다항식이 나오고, 불변인자가 유사류를 결정하므로 두 유사류가 $k$ 에서 이미 같다.

Jordan 표준형으로는 이 진술을 얻을 수 없다. Jordan 블록의 대각 성분은 고윳값이므로 $k$ 밖으로 나갈 수 있다.

## Jordan 형과 비교

$k$ 가 대수적으로 닫혀 있으면 각 $d_i$ 가 일차식의 곱으로 쪼개진다. 서로소 인자별로 [중국인의 나머지 정리](chinese-remainder-theorem.md)를 쓰면 다음 동형이 나온다.

$$
k\lbrack x\rbrack/(d_i)\cong\bigoplus k\lbrack x\rbrack/((x-\lambda_j)^{e_{ij}})
$$

직합은 $d_i$ 의 서로 다른 근 $\lambda_j$ 에 걸치고, $e_{ij}$ 는 $d_i$ 에서 $\lambda_j$ 의 중복도다. 오른쪽의 각 인자가 크기 $e_{ij}$ 인 Jordan 블록 하나다. 불변인자 분해를 초등인자 분해로 바꾸는 것이 유리 표준형에서 Jordan 형으로 옮기는 일이다. 두 분해가 같은 가군을 다르게 쪼갠 것이므로 블록 자료는 서로 번역된다.

## 유사 판정

$A,B\in M_n(k)$ 가 유사할 필요충분조건은 불변인자의 열이 같은 것이다. [고윳값](eigenvalues.md) 문서가 드는 예, 특성다항식이 같아도 유사하지 않은 $N$(오른쪽 위 성분만 $1$ 인 $2\times 2$ 행렬)과 영행렬은 불변인자가 각각 $(x^2)$ 과 $(x,x)$ 로 갈린다. 판정에 필요한 계산은 $xI-A$ 의 Smith 표준형이고, $k$ 의 사칙연산과 $k\lbrack x\rbrack$ 의 나눗셈만 쓴다.

# 활용

- Jordan 표준형이 요구하는 대수적 닫힘을 쓸 수 없을 때 유리 표준형을 쓴다. $\mathbb Q$ 나 [유한체](finite-fields.md) 위의 행렬을 유사류로 분류하는 것이 그런 경우다.
- 고윳값의 유사 판정. 특성다항식만으로는 유사를 판정하지 못한다는 그 문서의 지적에 불변인자 목록이 답을 준다.
- PID 위의 유한생성 가군의 구조정리를 $R=k\lbrack x\rbrack$ 에서 읽은 결과가 유리 표준형이다. $R=\mathbb Z$ 에서 읽으면 유한생성 아벨군의 구조정리가 되므로 두 분류 정리가 같은 진술의 두 경우다.
- 동반행렬은 다항식의 근을 그 행렬의 고윳값으로 바꾼다. [Newton 법](newton-method.md)의 활용 절이 적는 다항식 근 계산이 이 변환을 쓴다.

[^1]: D. Dummit and R. Foote, *Abstract Algebra*, 3rd ed., Wiley, 2004, 12.2 절. 유리 표준형의 존재와 불변인자의 유일성을 가군 구조정리에서 끌어낸다.

[^2]: R. A. Horn and C. R. Johnson, *Matrix Analysis*, 2nd ed., Cambridge University Press, 2013, 3.3 절. Smith 표준형으로 불변인자를 계산하는 절차와 체 확대에 대한 불변성을 다룬다.

# 연관 문서

## 선수지식

- [Jordan 표준형](jordan-canonical-form.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algebra #ring_theory
