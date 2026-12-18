# 유도 표현

# 개요

**유도 표현(induced representation)** 은 부분군의 표현 하나로 군 전체의 표현을 만드는 방법이다. 정삼각형의 대칭 여섯 개에서 회전 셋만 모은 부분군은 회전 하나에 $\omega^3=1$ 인 복소수 $\omega$ 를 주는 것으로 표현이 바로 정해지지만, 반사까지 행렬로 적으려면 무엇을 주어야 할지 알 수 없다.

유도 표현은 부분군의 표현을 잉여류 수만큼 복사해 나란히 놓고, 반사가 그 복사본들을 서로 바꾸게 해서 대칭 여섯 개 전체의 표현을 만든다. 만든 표현이 어떤 기약표현을 몇 번 포함하는지는 Frobenius 상호법칙으로 부분군에서 계산한다.

# 직관

정삼각형의 대칭군 $S_3$ 에서 $120^\circ$ 회전을 $r$, 반사 하나를 $f$ 라 하면 $r^3=1$, $f^2=1$, $rf=fr^2$ 이다. 회전 $1,r,r^2$ 은 부분군 $C_3$ 를 이루고, $C_3$ 의 1 차원 표현은 $r$ 에 $\omega=e^{2\pi i/3}$ 을 주는 것으로 정해진다. 이 표현이 사는 직선의 기저를 $e_1$ 이라 하면 $r e_1=\omega e_1$ 이다.

$f$ 는 $C_3$ 밖에 있어서 $f e_1$ 이 무엇인지 정해져 있지 않다. 그래서 새 기저 벡터 $e_2$ 를 하나 들이고 $e_2=f e_1$ 로 정한다. 그러면 $f e_2=f^2e_1=e_1$ 이고, $r e_2=rf e_1=fr^2e_1=\omega^2 fe_1=\omega^2e_2$ 이다. $r$ 과 $f$ 가 $e_1,e_2$ 를 다시 $e_1,e_2$ 의 배수로 보내므로 계산이 두 벡터 안에서 닫힌다.

기저 $e_1,e_2$ 로 적으면 두 원소는 다음 행렬이 된다.

$$
\begin{gathered}
r\mapsto\begin{pmatrix}\omega&0\cr 0&\omega^2\end{pmatrix}\cr
f\mapsto\begin{pmatrix}0&1\cr 1&0\end{pmatrix}
\end{gathered}
$$

대각합은 항등원에서 $2$, 회전에서 $\omega+\omega^2=-1$, 반사에서 $0$ 이다. [군의 표현](group-representations.md) 문서에서 정삼각형을 평면에서 돌리고 뒤집어 얻은 $2$ 차 표현의 지표와 같으므로, 이 두 행렬은 그 표현을 다른 기저로 적은 것이다. 회전의 표현 하나와 $C_3$ 의 잉여류 두 개 $C_3$, $fC_3$ 만으로 $S_3$ 의 기약표현을 얻었다.

# 정의

## 유도 표현

$H$ 가 유한군 $G$ 의 부분군이고 $(\sigma,W)$ 가 $H$ 의 표현이라 한다. $G$ 를 왼쪽 잉여류로 $G=g_1H\sqcup\dots\sqcup g_nH$ 와 같이 나누고, $W$ 를 $n$ 벌 복사해 다음 공간 $V$ 를 만든다.

$$
V=\bigoplus_{i=1}^n g_iW
$$

여기서 $g_iW$ 는 $W$ 의 복사본이고 그 원소를 $g_iw$ 로 쓴다. $g\in G$ 와 각 $i$ 에 대해 $gg_i=g_jh$ 인 $j$ 와 $h\in H$ 가 하나씩 정해지므로, $g$ 의 작용을 다음 식으로 정의한다.

$$
g\cdot(g_iw)=g_j\bigl(\sigma(h)w\bigr)
$$

이 표현 $V$ 를 $W$ 의 **유도 표현(induced representation)** 이라 하고 $\mathop{\mathrm{Ind}}\nolimits_H^G W$ 로 쓴다. 차수는 $\lbrack G:H\rbrack\dim W$ 다. 대표원 $g_i$ 를 다르게 골라도 동형인 표현이 나온다.

직관 절에서는 $g_1=1$, $g_2=f$ 이고 $W$ 는 $r\mapsto\omega$ 인 직선이다. $r\cdot f=f\cdot r^2$ 이므로 $r$ 은 $fW$ 를 $fW$ 로 보내면서 $\sigma(r^2)=\omega^2$ 을 곱한다. 이 계산이 직관 절의 $re_2=\omega^2e_2$ 다.

## 제한

$G$ 의 표현 $(\rho,V)$ 를 $H$ 의 원소에서만 본 것을 **제한(restriction)** 이라 하고 $\mathop{\mathrm{Res}}\nolimits_H^G V$ 로 쓴다. 직관 절의 $2$ 차 표현을 $C_3$ 로 제한하면 $r\mapsto\omega$ 인 직선과 $r\mapsto\omega^2$ 인 직선의 직합이다.

# 성질

## 유도 지표의 공식

$W$ 의 지표를 $\psi$ 라 하고, $H$ 밖에서 $\psi$ 를 $0$ 으로 늘린 함수를 $\dot\psi$ 라 한다. 유도 표현의 지표는 다음 값이다.

$$
\chi_{\mathrm{Ind}\psi}(g)=\frac{1}{\vert H\vert}\sum\dot\psi(x^{-1}gx)
$$

합은 $G$ 의 모든 원소 $x$ 에 걸친다. $g$ 가 복사본 $g_iW$ 를 자기 자신으로 보낼 때만 대각합에 기여하고, 그 조건은 $g_i^{-1}gg_i\in H$ 이다. 이 기여 $\psi(g_i^{-1}gg_i)$ 를 $i$ 에 대해 더하고, 각 잉여류 $g_iH$ 의 원소 $\vert H\vert$ 개가 같은 값을 준다는 점을 써서 $G$ 전체의 합으로 바꾸면 위 식이 나온다.

직관 절의 예에서 $r$ 의 켤레는 모두 $C_3$ 안에 있고 $r$ 과 $r^2$ 이 각각 세 번 나오므로 값은 $(3\omega+3\omega^2)/3=-1$ 이다. $f$ 의 켤레는 모두 반사라 $C_3$ 밖에 있으므로 값은 $0$ 이다.

## Frobenius 상호법칙

**Frobenius 상호법칙(Frobenius reciprocity)** 에 따르면, $H$ 의 류함수 $\psi$ 와 $G$ 의 류함수 $\chi$ 에 대해 다음 등식이 성립한다.

$$
\langle\mathop{\mathrm{Ind}}\nolimits_H^G\psi,\chi\rangle_G=\langle\psi,\mathop{\mathrm{Res}}\nolimits_H^G\chi\rangle_H
$$

좌변에 유도 지표의 공식을 넣고 $y=x^{-1}gx$ 로 바꾸면 $\chi$ 가 켤레에 불변이므로 합이 $H$ 위의 합 하나로 줄어 우변이 된다. 표현으로 쓰면 다음 동형이 된다.

$$
\mathop{\mathrm{Hom}}\nolimits_G(\mathop{\mathrm{Ind}}\nolimits_H^G W,V)\cong\mathop{\mathrm{Hom}}\nolimits_H(W,\mathop{\mathrm{Res}}\nolimits_H^G V)
$$

$C_3$ 의 자명표현을 $S_3$ 로 유도하면 두 잉여류 위의 순열표현이 된다. 부호표현은 회전에서 $1$ 이므로 $C_3$ 로 제한하면 자명표현이고, 상호법칙으로 유도 표현이 부호표현을 한 번 포함한다. $2$ 차 표현의 제한은 $\omega$ 와 $\omega^2$ 의 직선뿐이라 자명표현을 포함하지 않는다. 그래서 $\mathop{\mathrm{Ind}}\nolimits_{C_3}^{S_3}1$ 은 자명표현과 부호표현의 직합이다.

## Mackey 공식

$H$, $K$ 가 $G$ 의 부분군이고 $(\sigma,W)$ 가 $H$ 의 표현이라 한다. $s\in G$ 에 대해 $H_s=sHs^{-1}\cap K$ 로 두고, $H_s$ 의 원소 $x$ 에 $\sigma(s^{-1}xs)$ 를 주는 표현을 $W^s$ 라 한다. $KsH$ 꼴의 집합을 이중 잉여류(double coset)라 한다.

**Mackey 공식(Mackey formula)** 에 따르면, 이중 잉여류마다 대표 $s$ 를 하나씩 고를 때 다음 동형이 성립한다[^1].

$$
\mathop{\mathrm{Res}}\nolimits_K^G\thinspace\mathop{\mathrm{Ind}}\nolimits_H^G W\cong\bigoplus_{s\in K\backslash G/H}\mathop{\mathrm{Ind}}\nolimits_{H_s}^K W^s
$$

유도 표현의 복사본 $g_iW$ 들을 $K$ 가 섞는 방식대로 묶으면, 한 묶음이 이중 잉여류 하나이고 그 묶음이 우변의 한 항이다. 직관 절에서 $H=K=C_3$ 이면 이중 잉여류는 $C_3$ 와 $fC_3$ 둘이고, 두 항은 $r\mapsto\omega$ 와 $r\mapsto\omega^2$ 인 직선이다. 이 분해는 제한 절에서 본 분해와 같다.

## Mackey 기약성 판정

Mackey 공식과 Frobenius 상호법칙을 합치면 $\mathop{\mathrm{Ind}}\nolimits_H^G W$ 가 기약일 조건이 나온다. $W$ 가 기약이어야 하고, $s\notin H$ 인 모든 $s$ 에서 $W^s$ 와 $W$ 를 $sHs^{-1}\cap H$ 로 제한한 두 표현이 공통인 기약 성분을 갖지 않아야 한다.

$H$ 가 $G$ 의 정규부분군이고 $W$ 가 $H$ 의 기약표현이라 한다. $s\in G$ 에 대해 $\sigma^s(h)=\sigma(s^{-1}hs)$ 로 정한 표현을 $W$ 의 켤레라 한다. **Mackey 기약성 판정(Mackey's irreducibility criterion)** 의 정규부분군 판본에 따르면, $\mathop{\mathrm{Ind}}\nolimits_H^G W$ 가 기약일 필요충분조건은 $s\notin H$ 인 모든 $s$ 에 대해 $\sigma^s$ 가 $\sigma$ 와 동형이 아니라는 것이다[^1].

직관 절에서 $\sigma^f(r)=\sigma(frf)=\sigma(r^2)=\omega^2\ne\omega$ 이므로 유도 표현은 기약이다. $r\mapsto 1$ 인 자명표현은 $\sigma^f=\sigma$ 이므로 그 유도 표현은 기약이 아니고, 위 절에서 자명표현과 부호표현으로 갈라졌다.

## 다른 성질

- 추이성. $K\le H\le G$ 이면 $\mathop{\mathrm{Ind}}\nolimits_H^G\mathop{\mathrm{Ind}}\nolimits_K^H W\cong\mathop{\mathrm{Ind}}\nolimits_K^G W$ 다.
- 직합. 유도는 직합을 직합으로 보낸다.
- 자명표현의 유도. $\mathop{\mathrm{Ind}}\nolimits_H^G 1$ 은 $G$ 가 잉여류 집합 $G/H$ 에 작용하는 순열표현이다. $H=1$ 이면 정규표현이다.
- 텐서곱. [군환](group-rings.md)으로 쓰면 $\mathop{\mathrm{Ind}}\nolimits_H^G W=\mathbb C\lbrack G\rbrack\otimes_{\mathbb C\lbrack H\rbrack}W$ 다. 정의의 복사본 $g_iW$ 가 $g_i\otimes W$ 다.

# 활용

## 지표표 채우기

[지표표](character-table.md)를 채울 때 작은 부분군의 1 차원 표현을 유도해 새 지표를 얻는다. 유도한 지표와 이미 아는 기약지표의 내적을 Frobenius 상호법칙으로 계산해 빼면 남는 지표가 기약이거나 더 작은 조각이 된다. Brauer 유도 정리(Brauer's induction theorem)에 따르면 유한군의 모든 지표는 기본 부분군(elementary subgroup)의 1 차원 지표를 유도한 것들의 정수 계수 일차결합이다[^2].

## Artin L 함수

[Artin L 함수](artin-l-functions.md)는 유도에 대해 $L(s,\mathop{\mathrm{Ind}}\nolimits_H^G\rho)=L(s,\rho)$ 를 만족한다. Brauer 유도 정리로 모든 Artin L 함수가 1 차원 지표의 L 함수, 곧 Hecke L 함수(Hecke L-function)의 정수 거듭제곱의 곱이 되고, 그래서 복소평면 전체로 유리형 연장된다.

## 등질공간 위의 함수

[등질공간](homogeneous-spaces.md) $G/H$ 위의 함수 공간은 $H$ 의 자명표현을 유도한 것이다. [Lie 군](lie-groups.md)과 $p$ 진 군에서는 Borel 부분군 $B$ 의 1 차원 표현을 유도한 $\mathop{\mathrm{Ind}}\nolimits_B^G\chi$ 를 주계열 표현(principal series representation)이라 하고, [Satake 동형](satake-isomorphism.md)과 [Casselman–Shalika 공식](casselman-shalika.md)은 이 표현으로 진술된다.

[^1]: J.-P. Serre, *Linear Representations of Finite Groups*, Graduate Texts in Mathematics 42, Springer, 1977, §7.

[^2]: R. Brauer, "On Artin's L-series with general group characters", Annals of Mathematics 48 (1947), 502–514.

# 연관 문서

## 선수지식

- [군의 표현](group-representations.md)

## 더 알아보기

- [Steinberg 표현](steinberg-representation.md)
- [Harish-Chandra 유도](harish-chandra-induction.md)

#group_theory #linear_algebra #number_theory
