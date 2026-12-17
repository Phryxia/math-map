# Schwartz 핵 정리

# 개요

**Schwartz 핵 정리(Schwartz kernel theorem)** 는 매끄러운 함수를 분포로 보내는 연속 선형사상이 모두 두 변수 분포 하나로 적힌다는 정리다. 행렬은 벡터 $\varphi$ 를, 성분 $\varphi_j$ 에 $a_{ij}$ 를 곱해 $j$ 에 걸쳐 더한 값을 $i$ 번째 성분으로 하는 벡터로 보낸다. 적분 작용소는 함수 $\varphi$ 를, $k(x,y)\varphi(y)$ 를 $y$ 에 대해 적분한 함수로 보낸다. 그런데 항등사상이나 미분처럼 간단한 사상도 함수 $k(x,y)$ 로는 적히지 않는다. 이 정리는 $k$ 를 [Schwartz 분포](schwartz-distributions.md)로 넓히면 이런 사상이 빠짐없이, 하나의 핵으로 적힌다는 것을 보인다.

# 직관

$\mathbb R^n$ 에서 $\mathbb R^m$ 으로 가는 선형사상은 $m\times n$ 행렬 하나로 정해지고, 행렬의 성분 $a_{ij}$ 는 $j$ 번째 좌표에 $1$ 을 넣고 $i$ 번째 좌표를 읽은 값이다. 좌표가 연속으로 바뀌면 합이 적분이 되어 사상이 다음 꼴이 된다.

$$
(T\varphi)(x)=\int k(x,y)\varphi(y)\thinspace dy
$$

함수 $k(x,y)$ 가 행렬의 역할을 맡는다.

항등사상 $T\varphi=\varphi$ 를 이 꼴로 쓰려면 모든 $\varphi$ 와 $x$ 에서 위 적분이 $\varphi(x)$ 여야 한다. 함수 $k$ 로는 불가능하다. $\varphi$ 가 $x$ 근처에서 $0$ 이면 왼쪽이 $0$ 이어야 하므로 $k(x,\cdot)$ 은 $y=x$ 밖에서 $0$ 이고, 그러면 적분이 $0$ 이 된다.

그래서 $T\varphi$ 를 점마다 읽지 않고, 매끄러운 함수 $\psi$ 를 곱해 적분한 값으로 읽는다. 그 값은 다음 등식을 만족한다.

$$
\int\psi(x)\thinspace(T\varphi)(x)\thinspace dx=\iint k(x,y)\thinspace\psi(x)\varphi(y)\thinspace dx\thinspace dy
$$

오른쪽은 $k$ 를 두 변수 함수 $\psi(x)\varphi(y)$ 에 대어 본 값이다. 항등사상에서는 이 값이 $\psi\varphi$ 의 적분이므로, $k$ 를 대각선 $x=y$ 위에서 적분하는 분포로 두면 된다. 이 분포를 $\delta(x-y)$ 로 쓴다.

# 정의

## 시험함수의 텐서곱

$U\subset\mathbb R^m$, $V\subset\mathbb R^n$ 이 열린집합이다. $\psi\in C_c^\infty(U)$, $\varphi\in C_c^\infty(V)$ 에 대해 $U\times V$ 위의 다음 함수를 **텐서곱(tensor product)** 이라 한다.

$$
(\psi\otimes\varphi)(x,y)=\psi(x)\varphi(y)
$$

$\psi\otimes\varphi\in C_c^\infty(U\times V)$ 다.

## 연속 선형사상

$C_c^\infty(V)$ 의 열 $\varphi_k$ 가 $0$ 으로 수렴한다는 것은 모든 $\varphi_k$ 가 한 콤팩트 집합 밖에서 $0$ 이고, 모든 다중지표 $\alpha$ 에 대해 $\partial^\alpha\varphi_k$ 가 $0$ 으로 고르게 수렴한다는 뜻이다. 선형사상 $T:C_c^\infty(V)\to\mathcal D'(U)$ 가 **연속(continuous)** 이라는 것은 이런 열과 모든 $\psi\in C_c^\infty(U)$ 에서 $(T\varphi_k)(\psi)\to 0$ 이라는 뜻이다.

직관 절의 항등사상은 $U=V$ 일 때 $\varphi$ 를 분포 $T_\varphi$ 로 보낸다. $(T\varphi_k)(\psi)$ 의 절댓값이 $\sup\vert\varphi_k\vert$ 와 $\vert\psi\vert$ 의 적분의 곱 이하이므로 이 사상은 연속이다.

## Schwartz 핵

분포 $K\in\mathcal D'(U\times V)$ 가 선형사상 $T$ 의 **Schwartz 핵(Schwartz kernel)** 이라는 것은 모든 $\psi,\varphi$ 에서 다음 등식이 성립한다는 뜻이다.

$$
(T\varphi)(\psi)=K(\psi\otimes\varphi)
$$

직관 절의 항등사상의 핵은 $K(\chi)$ 를 $\chi(x,x)$ 의 적분으로 두는 분포다. $\chi=\psi\otimes\varphi$ 를 넣으면 $\psi\varphi$ 의 적분이 되어 위 식을 만족한다.

# 성질

## 핵 정리

**정리 (Schwartz).** 모든 $K\in\mathcal D'(U\times V)$ 는 위 식으로 연속 선형사상 $T:C_c^\infty(V)\to\mathcal D'(U)$ 를 정한다. 거꾸로 모든 연속 선형사상 $T:C_c^\infty(V)\to\mathcal D'(U)$ 는 Schwartz 핵을 갖고, 그 핵은 하나로 정해진다[^1].

$K$ 에서 $T$ 를 만드는 쪽은 분포의 정의에 있는 미분 횟수의 한계로 연속성이 확인된다. 핵이 하나라는 것은 텐서곱 $\psi\otimes\varphi$ 들의 일차결합이 $C_c^\infty(U\times V)$ 에서 조밀하다는 것에서 나온다.

## 존재의 증명

증명은 세 단계다. 첫째, $B(\psi,\varphi)=(T\varphi)(\psi)$ 는 각 변수에 대해 연속인 쌍선형형식이다. 받침이 고정된 콤팩트 집합 안에 있는 함수들로 제한하면 [균등유계성 원리](uniform-boundedness.md)에서 두 변수에 대해 함께 연속이다. 곧 $\vert B(\psi,\varphi)\vert$ 가 $\psi$ 와 $\varphi$ 의 도함수의 최댓값들의 곱으로 묶인다.

둘째, $U\times V$ 의 콤팩트 집합을 큰 정육면체 안에 두고, 그 위의 $\chi\in C_c^\infty$ 를 다음 [Fourier 급수](fourier-series.md)로 펼친다.

$$
\chi(x,y)=\sum c_{jk}e^{ij\cdot x}e^{ik\cdot y}
$$

합은 정수 성분 벡터 $j,k$ 전체에 걸친다. $\chi$ 가 매끄러우므로 $c_{jk}$ 는 $\vert j\vert+\vert k\vert$ 의 모든 거듭제곱보다 빨리 줄어든다.

셋째, $e^{ij\cdot x}$ 와 $e^{ik\cdot y}$ 에 차단 함수를 곱한 것을 $e_j$, $e_k$ 라 하자. $B(e_j,e_k)$ 는 첫 단계의 한계에서 $\vert j\vert+\vert k\vert$ 의 다항식으로 자란다. 그래서 다음 합이 수렴한다.

$$
K(\chi)=\sum c_{jk}B(e_j,e_k)
$$

합의 범위는 둘째 단계와 같다. 이 $K$ 가 분포의 조건을 만족하며 $K(\psi\otimes\varphi)=B(\psi,\varphi)$ 다.

## 예

| 사상 | 핵 |
| --- | --- |
| 항등사상 | $\delta(x-y)$ |
| 함수 $a$ 를 곱하기 | $a(x)\thinspace\delta(x-y)$ |
| 미분 $\partial/\partial x_i$ | $\partial_{x_i}\delta(x-y)$ |
| 분포 $u$ 로 합성곱하기 | $u(x-y)$ |
| $\varphi\mapsto(\int\varphi)\thinspace v$ | $v(x)\otimes 1$ |

미분연산자의 핵은 모두 대각선 $x=y$ 위에 받침이 있다. 합성곱의 핵은 $x-y$ 에만 의존하므로 평행이동과 교환하는 사상의 핵이다.

## 매끄러운 핵

핵 $K$ 가 매끄러운 함수인 것과 $T$ 가 받침이 콤팩트한 분포 전체로 연속하게 넓혀지고 그 값이 모두 매끄러운 함수인 것은 동치다. 이런 $T$ 를 **매끄럽게 하는 작용소(smoothing operator)** 라 한다. [열방정식](heat-equation.md)의 해를 시간 $t\gt 0$ 에서 읽는 사상은 핵이 정규분포 밀도이므로 매끄럽게 하는 작용소다.

## Hilbert 공간과 비교

$L^2$ 에서 $L^2$ 로 가는 유계 작용소 가운데 핵이 $L^2(U\times V)$ 의 함수인 것은 Hilbert–Schmidt 작용소(Hilbert–Schmidt operator)뿐이다. 이것은 [Schatten 아이디얼](schatten-ideals.md) $\mathcal S_2$ 이고, 항등사상은 여기에 들지 않는다. 핵을 함수 대신 분포로 두고, 정의역을 $L^2$ 대신 $C_c^\infty$ 로 좁혔기 때문에 모든 연속 선형사상이 핵을 갖는다.

Grothendieck 은 이 차이를 국소볼록 공간의 성질로 설명했다. $C_c^\infty(V)$ 는 연속 반노름 사이의 표준 사상이 모두 [핵 작용소](nuclear-operators.md)인 [핵 공간](nuclear-spaces.md)이고, 핵 공간에서는 두 텐서곱 완비화가 일치한다[^2]. 이로부터 다음 동형이 나오고, 이것이 핵 정리의 다른 진술이다.

$$
\mathcal D'(U\times V)\cong\mathcal D'(U)\thinspace\hat\otimes\thinspace\mathcal D'(V)
$$

# 활용

- [Green 함수](greens-function.md). 미분연산자의 역을 핵 정리로 쓴 핵이 Green 함수다. 미분연산자의 핵이 대각선에 받침을 두는 것과 달리 역의 핵은 대각선 밖에서도 $0$ 이 아니다.
- 의사미분 작용소(pseudo-differential operator)와 Fourier 적분 작용소(Fourier integral operator). 이 작용소들은 핵을 진동 적분으로 적어 정의하고, 핵의 특이점 위치로 작용소가 특이점을 어디로 옮기는지 계산한다[^3].
- 무작위 장. 받침이 콤팩트한 시험함수에 대해 정의된 무작위 분포의 공분산 $(\psi,\varphi)\mapsto\mathbb E\lbrack X(\psi)X(\varphi)\rbrack$ 는 연속 쌍선형형식이므로 두 변수 분포인 공분산 핵을 갖는다. Gauss 자유장(Gaussian free field)의 공분산 핵은 Laplace 작용소의 Green 함수다.

[^1]: L. Schwartz, "Théorie des noyaux", Proceedings of the International Congress of Mathematicians 1950, Vol. 1 (1952), 220–230.

[^2]: A. Grothendieck, "Produits tensoriels topologiques et espaces nucléaires", Memoirs of the American Mathematical Society 16 (1955).

[^3]: L. Hörmander, *The Analysis of Linear Partial Differential Operators I*, 2nd ed., Springer (1990), 5.2 절.

# 연관 문서

## 선수지식

- [Schwartz 분포](schwartz-distributions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #analysis
