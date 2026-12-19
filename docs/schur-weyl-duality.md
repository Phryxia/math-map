# Schur–Weyl 쌍대성

# 개요

**Schur–Weyl 쌍대성(Schur–Weyl duality)** 은 [벡터 공간](vector-spaces.md)을 여러 번 [텐서곱](tensor-products.md)한 공간에서, 모든 인자에 같은 [행렬](matrices.md)을 곱하는 작용과 인자의 순서를 바꾸는 작용이 공간을 같은 조각들로 쪼갠다는 정리다. $\mathbb C^2$ 를 두 번 텐서곱한 $4$ 차원 공간에서 두 인자를 바꾸어도 그대로인 텐서는 $e_1\otimes e_1$, $e_2\otimes e_2$, $e_1\otimes e_2+e_2\otimes e_1$ 이 만드는 $3$ 차원이고, 부호만 바뀌는 텐서는 $e_1\otimes e_2-e_2\otimes e_1$ 이 만드는 $1$ 차원이다. 두 조각은 각각 $2\times2$ 가역행렬의 기약표현이기도 하다. 인자가 $k$ 개일 때에도 순서 바꾸기로 쪼갠 조각이 그대로 행렬군의 기약표현이므로, 한쪽 군의 표현에서 다른 쪽 군의 표현이 정해진다.

# 직관

$V=\mathbb C^n$ 을 잡고 그 $k$ 중 텐서곱 $V^{\otimes k}$ 를 본다. 이 공간에는 일반선형군(general linear group)과 [대칭군](symmetric-groups.md)(symmetric group)이 작용한다.

- $\mathrm{GL}(n,\mathbb C)$ 가 각 인자에 똑같이 작용한다. $g\cdot(v_1\otimes\cdots\otimes v_k)=gv_1\otimes\cdots\otimes gv_k$ 이다.
- 대칭군 $S_k$ 가 인자의 순서를 바꾼다. $\sigma\cdot(v_1\otimes\cdots\otimes v_k)=v_{\sigma^{-1}(1)}\otimes\cdots\otimes v_{\sigma^{-1}(k)}$ 이다.

순서를 바꾼 뒤 같은 행렬을 곱한 결과와 행렬을 곱한 뒤 순서를 바꾼 결과가 같으므로 두 작용은 서로 교환한다.

$k=2$ 에서 $V\otimes V$ 는 다음처럼 대칭 부분과 반대칭 부분으로 갈린다.

$$
V\otimes V=\mathrm{Sym}^2V\oplus\Lambda^2V
$$

이 분해는 $S_2=\lbrace 1,\tau\rbrace$ 의 두 기약표현(자명표현과 부호표현)으로 텐서공간을 나눈 것이다. 그런데 나온 조각이 각각 $\mathrm{GL}(n)$ 의 기약표현이기도 하다.

$k=3$ 부터는 자명표현과 부호표현 말고 $S_3$ 의 2 차원 기약표현이 하나 더 있다. 이 표현에 대응하는 $\mathrm{GL}(n)$ 기약표현 $V_{(2,1)}$ 은 $V^{\otimes 3}$ 에 중복도 2 로 나타나고, 그 2 차원 중복 공간이 바로 $S_3$ 의 2 차원 기약표현이다. 대칭도 반대칭도 아닌 중간 대칭성은 Young 도형 $\lambda$ 로 색인된다.

# 정의

## 두 작용

$\rho:\mathbb C\lbrack S_k\rbrack\to\mathrm{End}(V^{\otimes k})$ 와 $\pi:\mathbb C\lbrack\mathrm{GL}(n)\rbrack\to\mathrm{End}(V^{\otimes k})$ 를 직관 절의 두 작용으로 두고 상을 각각 $\mathcal S$ 와 $\mathcal G$ 라 하자.

$k=2$ 이면 $\mathcal S$ 는 항등과 맞바꿈 $\tau(v\otimes w)=w\otimes v$ 로 펼쳐지는 $2$ 차원 대수이고, $\mathcal G$ 는 $g\otimes g$ 꼴 작용소들이 펼치는 대수다.

## 중심화대수

작용소 집합 $\mathcal A\subseteq\mathrm{End}(W)$ 의 **중심화대수(commutant, 가환자)** $\mathop{\mathrm{End}}\nolimits_{\mathcal A}(W)$ 는 $\mathcal A$ 의 모든 원소와 교환하는 작용소 $T$ 전체다.

$k=2$ 에서 $\tau$ 는 모든 $g\otimes g$ 와 교환하므로 $\mathcal S\subseteq\mathop{\mathrm{End}}\nolimits_{\mathcal G}(V\otimes V)$ 다. 대칭 부분 $\mathrm{Sym}^2V$ 위의 항등은 $(1+\tau)/2$ 로 $\mathcal S$ 에 들어 있다.

## 두 쪽의 기약표현

$k$ 의 분할 $\lambda\vdash k$ 마다 $S^\lambda$ 는 $\lambda$ 에 대응하는 [Specht 가군](specht-modules.md)(Specht module), 곧 $S_k$ 의 기약표현이다. $V_\lambda$ 는 최고무게 $\lambda$ 의 $\mathrm{GL}(n)$ 기약 다항식표현이다. $\ell(\lambda)$ 는 $\lambda$ 의 행의 수다.

$\lambda=(2)$ 이면 $S^{(2)}$ 는 자명표현, $V_{(2)}=\mathrm{Sym}^2V$ 이고, $\lambda=(1,1)$ 이면 $S^{(1,1)}$ 은 부호표현, $V_{(1,1)}=\Lambda^2V$ 다.

# 성질

## Schur–Weyl 쌍대성

Schur(1901)와 Weyl(1939)에 따르면 두 상은 서로의 중심화대수다. 곧 다음 두 등식이 성립한다.

$$
\begin{gathered}
\mathop{\mathrm{End}}\nolimits_{\mathcal G}(V^{\otimes k})=\mathcal S\cr
\mathop{\mathrm{End}}\nolimits_{\mathcal S}(V^{\otimes k})=\mathcal G
\end{gathered}
$$

$\mathrm{GL}(n)$ 과 교환하는 작용소는 전부 순열 작용소의 선형결합이고, 그 역도 성립한다. 따라서 $(\mathcal G,\mathcal S)$ 이중가군으로서 다음 분해가 있다.

$$
V^{\otimes k}\cong\bigoplus V_{\lambda}\otimes S^{\lambda}
$$

직합은 $\ell(\lambda)\le n$ 인 분할 $\lambda\vdash k$ 에 걸친다. 같은 분할 $\lambda$ 가 $S_k$ 쪽 기약표현과 $\mathrm{GL}(n)$ 쪽 기약표현을 함께 색인하고, 한쪽의 중복도 공간이 다른 쪽의 기약표현이다. $k=2$ 에서는 직관 절의 $V\otimes V=\mathrm{Sym}^2V\oplus\Lambda^2V$ 가 이 분해다.

## 차원 공식

두 차원이 서로 다른 조합론으로 주어진다. $\lambda$ 의 칸 $(i,j)$ 에서 후크 길이를 $h(i,j)$ 라 하면 후크 길이 공식은 다음 등식이다.

$$
\dim S^{\lambda}=f^{\lambda}=\frac{k!}{\prod h(i,j)}
$$

$\mathrm{GL}(n)$ 쪽은 내용 $c(i,j)=j-i$ 를 써서 다음 후크-내용 공식으로 주어진다.

$$
\dim V_{\lambda}=\prod\frac{n+c(i,j)}{h(i,j)}
$$

두 곱은 $\lambda$ 의 모든 칸 $(i,j)$ 에 걸친다. 두 번째 값은 모양이 $\lambda$ 이고 성분이 $1,\dots,n$ 인 반표준 Young 배열(semistandard Young tableau, SSYT)의 개수와 같고, 그것이 곧 $s_\lambda(1,\dots,1)$ 이다.

분해의 차원을 세면 다음 항등식이 된다. 합은 $\ell(\lambda)\le n$ 인 $\lambda\vdash k$ 에 걸친다.

$$
n^{k}=\sum f^{\lambda}\cdot\dim V_{\lambda}
$$

## 지표 판본

두 작용의 지표를 동시에 취하면 [대칭함수](symmetric-functions.md) 항등식이 나온다. $g\in\mathrm{GL}(n)$ 의 [고윳값](eigenvalues.md)을 $x_1,\dots,x_n$ 으로, $\sigma\in S_k$ 의 순환형을 $\mu$ 라 하면 $V^{\otimes k}$ 위의 대각합은 다음 값이다.

$$
\mathrm{tr}(g\otimes\sigma)=p_{\mu}(x)=\sum\chi^{\lambda}(\mu)\thinspace s_{\lambda}(x)
$$

합은 $\lambda\vdash k$ 에 걸친다. 왼쪽은 직접 계산되고(각 순환이 대각합 하나를 주어 거듭제곱합 $p_\mu$ 가 나온다) 오른쪽은 분해에서 나온다. 이것이 거듭제곱합을 [Schur 다항식](schur-polynomials.md)으로 전개하는 고전적 공식이고, 계수가 [군의 표현](group-representations.md) 이론의 대칭군 지표표다.

## 이중 중심화 정리

유한차원 반단순대수 $A,B$ 가 한 공간 $W$ 에 교환하며 작용하고 서로의 중심화대수라 하자. 이중 중심화 정리에 따르면 $W$ 는 다음 꼴로 분해된다.

$$
W\cong\bigoplus M_i\otimes N_i
$$

$M_i$ 는 $A$ 기약, $N_i$ 는 $B$ 기약이며 짝이 일대일이다. 증명은 $W$ 를 $A$ [가군](modules.md)으로 분해하고, $A$ 와 교환하는 작용소가 각 등형 성분의 중복 공간에만 작용한다는 Schur 보조정리를 쓰는 것이다. 중심화대수가 정확히 $B$ 라는 가정이 중복 공간에 $B$ 가 기약으로 작용함을 준다.

그러므로 증명에서 보일 것은 중심화대수가 그 이상 크지 않다는 사실 하나다. $\mathrm{GL}(n)$ 과 교환하는 작용소가 순열 작용소의 결합으로만 나온다는 사실이 핵심이고, 이것은 다중선형대수의 계산으로 보인다.

## 중심화대수가 정확히 맞는 조건

$n$ 차원 공간에서 $n+1$ 개를 반대칭화하면 $0$ 이므로 행이 $n$ 개보다 많은 Young 도형은 나타나지 않는다. $n\ge k$ 이면 $\mathbb C\lbrack S_k\rbrack\to\mathcal S$ 가 단사이고 $\mathcal S\cong\mathbb C\lbrack S_k\rbrack$ 다. $n\lt k$ 이면 핵이 생긴다. 행이 $n$ 개를 넘는 $\lambda$ 성분이 죽기 때문이다.

이때도 정리 자체는 성립하지만 $S_k$ 의 표현 가운데 일부만 보인다. 예컨대 $n=1$ 이면 $V^{\otimes k}$ 가 1 차원이고 $S_k$ 는 자명하게만 작용한다.

## 다른 군과 대수의 쌍

아래 쌍에서도 두 작용이 서로의 중심화대수가 된다.

| 한쪽 | 다른 쪽 | 이름 |
|---|---|---|
| $\mathrm{GL}(n)$ | $S_k$ | Schur–Weyl |
| $\mathrm O(n)$ 또는 $\mathrm{Sp}(n)$ | [Brauer 대수](brauer-algebras.md) | Brauer 쌍대성 |
| 양자군 $U_q(\mathfrak{gl}(n))$ | Hecke 대수 $H_k(q)$ | Jimbo 쌍대성 |
| $\mathfrak{gl}(n)$ | 퇴화 아핀 Hecke | 아핀 판본 |
| $\mathrm{GL}(n)\times\mathrm{GL}(m)$ | 없음 | Howe 쌍대성 |

[양자군](quantum-groups.md) 판본에서는 $q$ 를 넣으면 대칭군 대신 Hecke 대수가 오고, 순서 바꾸기가 땋임으로 바뀐다. 이 변형에서 [Jones 다항식](jones-polynomial.md) 같은 [매듭 불변량](knot-invariants.md)이 나온다. 인자를 바꾸는 대칭이 인자를 꼬는 대칭으로 완화되면 3 차원 위상수학과 이어진다.

## 계산에 쓰는 방식

실제 계산에서는 주로 세 방향으로 쓴다.

- 텐서곱 분해. $V_\lambda\otimes V_\mu$ 의 기약 분해 계수(Littlewood–Richardson)가 대칭군 쪽 유도표현 분해와 같은 수다. 한쪽에서 어려운 계산이 다른 쪽에서 쉬울 때가 있다.
- 불변식론. $\mathrm{GL}(n)$ 불변식을 찾는 문제가 $S_k$ 작용의 자명성분을 찾는 문제로 바뀐다. 고전적 불변식론의 제 1 기본정리가 이 형태로 서술된다.
- 양자정보. $V^{\otimes k}$ 를 상태가 $n$ 개인 입자 $k$ 개의 상태공간으로 읽으면 분해의 성분이 측정의 단위가 된다. Schur 변환이 다항시간에 계산 가능하다는 것이 이 응용의 전제다.

# 활용

## 두 표현론 사이의 사전

- 표현론의 사전. 대칭군 표현론(조합적, Young 배열)과 $\mathrm{GL}(n)$ 표현론(기하적, 최고무게)을 서로 번역한다. 한쪽의 정리가 다른 쪽 정리를 곧바로 준다.
- 대칭함수 이론의 근거. 거듭제곱합–Schur 전개, Cauchy 항등식, [Littlewood–Richardson 규칙](littlewood-richardson.md)이 전부 이 분해에서 따라 나온다. Schur 다항식의 여러 정의가 왜 일치하는지가 여기서 설명된다.
- 양자정보. Schur–Weyl 변환이 $k$ 개 복사본에서 스펙트럼을 추정하는 최적 측정을 주고, 양자 자료 압축과 얽힘 농축에 쓰인다.
- 통계물리와 적분가능계. 스핀 사슬의 대칭성을 두 방향에서 쪼개는 표준 기법이고, 양자군 판본이 Yang–Baxter 방정식과 직접 연결된다.

# 연관 문서

## 선수지식

- [Schur 다항식](schur-polynomials.md)
- [군의 표현](group-representations.md)

## 더 알아보기

- [Brauer 대수](brauer-algebras.md)

#algebra #group_theory #combinatorics #linear_algebra
