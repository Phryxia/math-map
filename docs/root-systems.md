# 근계

# 개요

**근계(root system)** 는 공간에 놓인 유한 개의 벡터로, 각 벡터에 수직인 거울로 전체를 비추어도 제자리로 오고 벡터 사이의 각도가 정해진 몇 가지뿐인 배치다. 평면에서 정육각형의 꼭짓점을 가리키는 벡터 여섯 개는 어느 벡터에 수직인 직선으로 뒤집어도 서로 위치를 바꿀 뿐이고, 이웃한 두 벡터의 각도는 $60^\circ$ 다. 반사와 각도 조건만으로 이런 배치가 몇 가지로 제한되는지 묻게 된다. 조건에서 두 벡터 사이의 각도가 $90^\circ,60^\circ,45^\circ,30^\circ$ 와 그 보각으로 제한되고, 이것으로 배치 전체가 네 무한 계열과 다섯 예외로 분류된다.

# 직관

복소 반단순 [Lie 대수](lie-algebras.md)는 [Cartan 부분대수](cartan-subalgebras.md) $\mathfrak h$ 의 동시 고유공간으로 다음처럼 분해된다[^1].

$$
\mathfrak g=\mathfrak h\oplus\bigoplus_{\alpha\in\Phi}\mathfrak g_\alpha
$$

여기 나오는 유한집합 $\Phi\subset\mathfrak h^\ast$ 가 근계다. 각 $\dim\mathfrak g_\alpha=1$ 이므로 대수의 정보가 유클리드 공간 안의 유한개 벡터로 압축된다.

이 벡터들은 **정수성** 조건을 만족한다. 두 근 $\alpha,\beta$ 에 대해 다음 값이 정수다.

$$
\langle\beta,\alpha\rangle=\frac{2(\beta,\alpha)}{(\alpha,\alpha)}\in\mathbb Z
$$

$\langle\alpha,\beta\rangle\langle\beta,\alpha\rangle=4\cos^2\theta$ 가 $0,1,2,3$ 중 하나이므로 두 근 사이의 각도가 $90^\circ,60^\circ,45^\circ,30^\circ$ 와 그 보각으로 제한된다.

각 근 $\alpha$ 마다 $\mathfrak{sl}(2)$ 부분대수 $\lbrace E_\alpha,F_\alpha,H_\alpha\rbrace$ 가 있다. $\mathfrak g$ 를 이 $\mathfrak{sl}(2)$ 의 표현으로 보면 올림·내림 논법으로 무게가 $2$ 씩 오르내리는 정수 사슬이 나오고 정수성 조건이 따라온다. 초평면 $\alpha^\perp$ 에 대한 반사 $s_\alpha(\beta)=\beta-\langle\beta,\alpha\rangle\thinspace\alpha$ 는 이 무게열의 양 끝을 맞바꾼다. 이 반사가 $\Phi$ 를 $\Phi$ 로 보내므로 근계는 자기 자신의 반사들에 닫혀 있고, 그 반사들이 생성하는 유한군이 [Weyl 군](weyl-groups.md)이다. 2 차원에서 두 벡터를 놓고 반사를 반복하면 각도가 $60^\circ$ 일 때 근 6 개의 $A_2$, $45^\circ$ 일 때 8 개의 $B_2$, $30^\circ$ 일 때 12 개의 $G_2$ 가 나오고, 다른 각도에서는 벡터가 무한히 생겨 유한성이 깨진다.

$\Phi$ 를 초평면 하나로 둘로 나누고 한쪽에서 두 원소의 합으로 쓰이지 않는 것만 남기면 기저가 되고, 이 기저의 원소를 단순근이라 한다. 단순근 사이의 각도는 둔각뿐이므로 근계의 정보가 단순근 쌍마다의 정수 하나로 줄고, 분류가 그 정수들로 그린 그래프의 모양을 세는 문제가 된다.

# 정의

이 절의 예는 개요의 정육각형 배치 $A_2$ 다. 길이가 같고 사이각이 $120^\circ$ 인 $\alpha,\beta$ 로 $\Phi=\lbrace\pm\alpha,\pm\beta,\pm(\alpha+\beta)\rbrace$ 이다.

## 근계

**근계** 는 [내적 공간](inner-product-spaces.md)인 유클리드 공간 $V$ 의 유한 부분집합 $\Phi$ 가운데 다음 네 조건을 만족하는 것이다.

- $\Phi$ 가 $V$ 를 생성하고 $0\notin\Phi$ 다.
- $\alpha\in\Phi$ 이면 $\Phi\cap\mathbb R\alpha=\lbrace\pm\alpha\rbrace$ 다(축약 조건, reduced).
- 모든 $\alpha\in\Phi$ 에 대해 $s_\alpha(\Phi)=\Phi$ 다.
- 모든 $\alpha,\beta\in\Phi$ 에 대해 $\langle\beta,\alpha\rangle\in\mathbb Z$ 다.

$\dim V=n$ 을 **랭크(rank)** 라 한다. 근계가 두 직교하는 근계의 합집합으로 쪼개지지 않으면 **기약(irreducible)** 이다.

$A_2$ 는 랭크 $2$ 인 기약 근계다. $\langle\beta,\alpha\rangle=2\cos 120^\circ=-1$ 이고, $s_\alpha(\beta)=\beta+\alpha$ 가 $\Phi$ 에 있다. 사이각이 $60^\circ$ 인 두 벡터로 만든 $\lbrace\pm\alpha,\pm\beta\rbrace$ 는 $s_\alpha(\beta)=\beta-\alpha$ 가 집합 밖에 있으므로 근계가 아니다.

## 양근과 단순근

$\Phi$ 의 어느 원소도 지나지 않는 초평면 하나를 잡아 한쪽에 놓인 근을 **양근(positive root)** $\Phi^+$ 라 하고, 양근 중 두 양근의 합으로 쓰이지 않는 것들을 **단순근(simple root)** $\Delta=\lbrace\alpha_1,\dots,\alpha_n\rbrace$ 이라 한다.

$A_2$ 에서 $\Phi^+=\lbrace\alpha,\beta,\alpha+\beta\rbrace$ 로 잡으면 $\alpha+\beta$ 는 두 양근의 합이므로 $\Delta=\lbrace\alpha,\beta\rbrace$ 다.

## Dynkin 도표

**Dynkin 도표(Dynkin diagram)** 는 꼭짓점이 단순근이고, $\alpha_i$ 와 $\alpha_j$ 를 $\langle\alpha_i,\alpha_j\rangle\langle\alpha_j,\alpha_i\rangle$ 개의 선으로 잇고, 길이가 다르면 긴 쪽으로 화살표를 그린 그래프다.

$A_2$ 에서는 $\langle\alpha,\beta\rangle\langle\beta,\alpha\rangle=(-1)(-1)=1$ 이므로 꼭짓점 둘을 선 하나로 잇는다. 아래는 $A_3$, $D_4$, $E_6$ 의 도표다.

```mermaid
graph LR
  subgraph "A_3"
    a1((α1)) --- a2((α2)) --- a3((α3))
  end
  subgraph "D_4"
    d1((α1)) --- d2((α2))
    d3((α3)) --- d2
    d4((α4)) --- d2
  end
  subgraph "E_6"
    e1((α1)) --- e2((α2)) --- e3((α3)) --- e4((α4)) --- e5((α5))
    e6((α6)) --- e3
  end
```

## Cartan 행렬과 Weyl 군

단순근 $\Delta=\lbrace\alpha_1,\dots,\alpha_n\rbrace$ 의 **Cartan 행렬(Cartan matrix)** 은 다음 정수를 성분으로 하는 [행렬](matrices.md)이다.

$$
A_{ij}=\langle\alpha_j,\alpha_i\rangle=\frac{2(\alpha_j,\alpha_i)}{(\alpha_i,\alpha_i)}
$$

**Weyl 군(Weyl group)** 은 반사들이 생성하는 군 $W=\langle s_\alpha:\alpha\in\Phi\rangle$ 이다.

$A_2$ 의 Cartan 행렬은 다음 행렬이다.

$$
\begin{pmatrix}2&-1\cr -1&2\end{pmatrix}
$$

$A_2$ 의 Weyl 군은 $\alpha,\beta,\alpha+\beta$ 에 수직인 세 직선에 대한 반사가 생성하고, 정삼각형의 대칭 여섯 개로 된 군 $S_3$ 이다.

## 근격자와 무게격자

단순근이 생성하는 [격자](lattices.md)를 **근격자(root lattice)** $Q$ 라 하고, 모든 근 $\alpha$ 에 대해 $\langle\lambda,\alpha\rangle$ 가 정수인 벡터 $\lambda$ 들의 격자를 **무게격자(weight lattice)** $P$ 라 한다.

$A_2$ 에서 $\varpi=(2\alpha+\beta)/3$ 은 $\langle\varpi,\alpha\rangle=1$, $\langle\varpi,\beta\rangle=0$ 이므로 무게격자에 속하지만 근격자에는 속하지 않는다.

# 성질

## 기약 분해와 단순근

모든 근계는 기약 근계의 직교합으로 유일하게 분해된다. 단순근은 $V$ 의 기저이고, 모든 근이 단순근의 정수계수 조합이며 계수의 부호가 일정하다.

## Cartan 행렬과 Weyl 군의 성질

단순근 사이의 각도는 항상 둔각이므로 Cartan 행렬은 대각성분이 $2$ 이고 비대각성분이 $0,-1,-2,-3$ 인 정수행렬이다. 이 행렬이 근계를 결정하고, 따라서 반단순 Lie 대수를 동형을 빼고 결정한다.

Weyl 군은 단순반사 $s_1,\dots,s_n$ 만으로 생성되고, 생성원은 다음 관계를 만족한다.

$$
(s_is_j)^{m_{ij}}=1
$$

$m_{ii}=1$ 이고 $m_{ij}$ 는 $\alpha_i,\alpha_j$ 사이의 각도가 정한다. $90^\circ$ 이면 2, $120^\circ$ 이면 3, $135^\circ$ 이면 4, $150^\circ$ 이면 6 이다. 이 형태의 표시를 가진 군이 [Coxeter 군](coxeter-groups.md)이고, Weyl 군은 결정학적 조건을 만족하는 유한 Coxeter 군이다.

## 근격자와 무게격자의 몫

$Q\subset P$ 이고 몫 $P/Q$ 는 유한군으로, 대응하는 단순연결 [Lie 군](lie-groups.md) $\tilde G$ 의 중심과 다음처럼 동형이다.

$$
P/Q\cong Z(\tilde G)
$$

$A_n$ 에서는 $\mathbb Z/(n+1)$ 이고 $E_8$ 에서는 자명군이다. $E_8$ 의 근격자는 무게격자와 같아 자기쌍대, 곧 유니모듈러다. [구 채우기](sphere-packing.md)와 [theta 급수](theta-series.md)에서 쓰는 $E_8$ 격자의 성질도 이 사실에 기댄다.

## Killing–Cartan 분류

연결된 Dynkin 도표의 분류는 가지가 셋 이상일 수 없고 가지의 길이 조합이 몇 가지뿐이라는 부등식 계산으로 끝난다.

기약 근계는 다음 표의 아홉 형이 전부다.

| 형 | 랭크 | 근 개수 | Weyl 군 위수 | 대응 Lie 대수 |
|---|---|---|---|---|
| $A_n$ | $n$ | $n(n+1)$ | $(n+1)!$ | $\mathfrak{sl}(n+1)$ |
| $B_n$ | $n\ge2$ | $2n^2$ | $2^nn!$ | $\mathfrak{so}(2n+1)$ |
| $C_n$ | $n\ge3$ | $2n^2$ | $2^nn!$ | $\mathfrak{sp}(2n)$ |
| $D_n$ | $n\ge4$ | $2n(n-1)$ | $2^{n-1}n!$ | $\mathfrak{so}(2n)$ |
| $G_2$ | 2 | 12 | 12 | $\mathfrak g_2$ |
| $F_4$ | 4 | 48 | 1152 | $\mathfrak f_4$ |
| $E_6$ | 6 | 72 | 51840 | $\mathfrak e_6$ |
| $E_7$ | 7 | 126 | 2903040 | $\mathfrak e_7$ |
| $E_8$ | 8 | 240 | 696729600 | $\mathfrak e_8$ |

$B_n$ 과 $C_n$ 은 근의 길이를 맞바꾼 쌍대이고 근 개수와 Weyl 군이 같지만 Lie 대수는 다르다. 랭크 조건은 낮은 랭크의 우연한 동형 $B_2\cong C_2$, $D_3\cong A_3$, $D_2\cong A_1\times A_1$ 을 피한다.

증명은 단순근을 단위벡터로 정규화한 뒤 남는 조건, 곧 일차독립이고 서로의 내적이 양수가 아니라는 조건만으로 진행한다. 이 조건을 만족하는 벡터 집합을 허용 배치라 하면 그 부분집합도 허용 배치이므로, 작은 도표를 금지하는 것으로 큰 도표를 걸러낼 수 있다. 단계는 다섯이다.

1. 서로 다른 단순근의 Cartan 정수의 곱 $\langle\alpha_i,\alpha_j\rangle\langle\alpha_j,\alpha_i\rangle=4\cos^2\theta$ 는 $0,1,2,3$ 뿐이다. 값이 4 이면 두 근이 비례한다.
2. 도표에 사이클이 없다. 사이클을 이루는 단위벡터들의 합의 노름을 계산하면 $0$ 이하가 되어 일차독립에 어긋난다.
3. 한 꼭짓점에 이어진 선의 수가 3 을 넘지 않는다. 이웃한 단위벡터들이 서로 직교하므로 Bessel 부등식이 상한을 준다.
4. 단선으로만 이어진 사슬은 그 벡터들의 합으로 대체해도 허용 배치가 유지된다. 이 수축으로 이중선이 둘인 도표와 분기점이 둘인 도표가 금지된다.
5. 남는 것은 분기점이 하나인 $T$ 모양뿐이고, 세 가지의 길이 $p,q,r$ 가 $1/p+1/q+1/r\gt 1$ 을 만족해야 한다. 해는 $(1,q,r)$, $(2,2,r)$, $(2,3,3)$, $(2,3,4)$, $(2,3,5)$ 이고 차례로 $A$, $D$, $E_6$, $E_7$, $E_8$ 이다.

이중선과 삼중선을 허용하면 $B_n$, $C_n$, $F_4$, $G_2$ 가 같은 계산에서 나온다. 5 단계의 부등식은 해가 유한하므로 예외도 다섯 개에서 멈춘다.

## 반사가 생성하는 근계

단순근에서 출발해 반사를 닫힐 때까지 적용하면 근계 전체가 나온다.

직관 절의 세 경우 $A_2$, $B_2$, $G_2$ 는 모두 랭크가 2 이고 근이 평면 위에 놓이며, 단순근 사이의 각도 $120^\circ,135^\circ,150^\circ$ 의 차이가 근의 개수를 $6,8,12$ 로 가른다. $G_2$ 의 Cartan 행렬에 나타나는 $-3$ 은 근 길이 비가 $\sqrt3$ 이라는 뜻이고 $G_2$ 에서만 나온다.

랭크 2 에서는 Weyl 군이 정 $n$ 각형의 이면체군이라 위수가 근 개수와 같다. $A_3$ 에서는 근 12 개에 Weyl 군 위수가 24 다.

## 표현론에서 하는 역할

근계가 정해지면 유한차원 기약표현이 **지배적 정수 무게** $\lambda\in P^+$ 로 분류되고, 지표는 [Weyl 지표 공식](weyl-character-formula.md)에 따라 다음 식이 된다.

$$
\mathrm{ch}V_\lambda=\frac{\sum(-1)^{\ell(w)}e^{w(\lambda+\rho)}}{\sum(-1)^{\ell(w)}e^{w(\rho)}}
$$

분자와 분모의 합은 모두 Weyl 군의 원소 $w$ 에 걸치는 교대합이고, $\rho$ 는 양근 전체의 합의 절반이다. 이 공식에서 다음 차원 공식이 나온다.

$$
\dim V_\lambda=\prod\frac{(\lambda+\rho,\alpha)}{(\rho,\alpha)}
$$

곱은 양근 $\alpha$ 에 걸친다. 표현의 지표가 유한군 $W$ 위의 합으로 계산된다. $\mathfrak{sl}(2)$ 의 올림·내림 논법을 근계 전체로 조직화한 결과다.

## ADE 현상

모든 근의 길이가 같은 단순끈 근계 $A_n,D_n,E_6,E_7,E_8$ 의 목록이 여러 곳에 나타난다.

- $\mathrm{SU}(2)$ 의 유한 부분군 (McKay 대응).
- $\mathbb C^2$ 의 유한군 몫으로 생기는 Kleinian 특이점과 그 해소의 예외곡선 배치.
- 유한개의 기약표현만 갖는 quiver (Gabriel 정리).
- $\mathrm{SU}(2)$ WZW 등각장론의 모듈러 불변량 (Cappelli–Itzykson–Zuber 분류).

이 분류 문제들은 모두 Killing–Cartan 분류 절의 $1/p+1/q+1/r\gt 1$ 부등식으로 귀착되어 같은 목록을 내놓고, 그 부등식은 구면의 유한 대칭 배치가 몇 개뿐이라는 사실에서 온다. 정다면체의 분류와 삼각군이 구면과 평면과 쌍곡 가운데 어디에 놓이는지도 같은 부등식이 정하며, 해 $(2,3,5)$ 가 $E_8$ 과 정이십면체에 함께 대응한다.

# 활용

## Lie 형 유한 단순군

Chevalley 는 근계와 Cartan 행렬만으로 복소 Lie 대수의 정수 기저인 [Chevalley 기저](chevalley-basis.md)를 잡고 그것을 체 $\mathbb F_q$ 로 환원해 유한군을 만들었다. 이렇게 얻은 $A_n(q),\dots,E_8(q)$ 와 뒤틀린 변종이 [유한 단순군 분류](finite-simple-groups.md)의 16 개 무한 계열이다.

## Langlands 쌍대

근계 $\Phi$ 에서 근과 쌍대근을 맞바꾸면 다시 근계가 된다. $B_n$ 과 $C_n$ 이 서로 바뀌고 나머지는 자기쌍대다. 이 조작으로 얻는 군이 [Langlands 강령](langlands-program.md)의 쌍대군 ${}^L\negthinspace G$ 이고, 강령의 진술이 근계 데이터의 대칭으로 서술된다.

## 결정학과 조합론

Weyl 군은 결정학적 반사군이므로 격자를 보존하는 대칭에 대응한다. 결정의 점군이 $2,3,4,6$ 회 회전만 허용하는 것은 Cartan 정수의 정수성과 같은 계산이다. Weyl 군의 Bruhat 순서, Schubert 다항식, [깃발다양체](flag-varieties.md)의 셈법이 근계 위에서 전개된다.

[^1]: 표준 참고서는 J. Humphreys, *Introduction to Lie Algebras and Representation Theory* (1972) 3 장과 J. Humphreys, *Reflection Groups and Coxeter Groups* (1990). 분류의 상세한 도표 논증은 N. Bourbaki, *Groupes et algèbres de Lie* 4–6 장. McKay 대응과 ADE 는 P. Slodowy, *Simple Singularities and Simple Algebraic Groups* (1980).

# 연관 문서

## 선수지식

- [Lie 대수](lie-algebras.md)
- [Cartan 부분대수](cartan-subalgebras.md)
- [내적 공간](inner-product-spaces.md)

## 더 알아보기

- [Coxeter 군](coxeter-groups.md)
- [최고무게 가군](highest-weight-modules.md)
- [Chevalley 기저](chevalley-basis.md)
- [아핀 Lie 대수](affine-lie-algebras.md)
- [클러스터 대수](cluster-algebras.md)

#algebra #linear_algebra #combinatorics
