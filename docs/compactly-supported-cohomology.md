# 콤팩트 지지 코호몰로지

# 개요

**콤팩트 지지 코호몰로지(compactly supported cohomology)** 는 공간의 구멍을 셀 때 무한히 먼 곳까지 뻗는 것은 빼고 유한한 범위에 머무는 것만 세는 코호몰로지다. 직선 $\mathbb R$ 은 한 점으로 줄어들어 보통의 코호몰로지가 점과 같지만, 콤팩트 지지 코호몰로지는 차수 $1$ 에 $\mathbb Z$ 를 하나 갖고, 이것은 $\mathbb R$ 에 무한원점을 붙인 원의 차수 $1$ 구멍과 같다. 콤팩트 지지 코호몰로지를 쓰면 콤팩트하지 않은 $n$ 차원 다양체에서도 차수 $k$ 와 차수 $n-k$ 를 짝짓는 쌍대성이 성립한다.

# 직관

$\mathbb R$ 은 1 차원 유향 다양체이고 호몰로지는 $H_0=\mathbb Z$, $H_1=0$ 이며 [코호몰로지](cohomology.md)도 $H^0=\mathbb Z$, $H^1=0$ 이다. 닫힌 다양체에서 성립하는 [Poincaré 쌍대성](poincare-duality.md)이 $H^0\cong H_1$ 을 요구하면 $\mathbb Z$ 와 $0$ 을 같다고 해야 하므로 어긋난다. 기본류가 있어야 쌍대성 사상을 세우는데 $H_1(\mathbb R)=0$ 이라 기본류가 없다.

$\mathbb R$ 위의 1 형식 $f\thinspace dx$ 를 지지가 콤팩트한 것으로 한정해 본다. 이것이 지지가 콤팩트한 함수의 미분 $dg$ 이면 $\mathbb R$ 전체에서 $f$ 를 적분한 값은 $g(\infty)-g(-\infty)=0$ 이다. 거꾸로 적분이 $0$ 이면, $g(x)$ 를 $-\infty$ 에서 $x$ 까지 $f$ 를 적분한 값으로 둘 때 $g$ 는 지지가 콤팩트하다. 그래서 적분이 콤팩트 지지 1 형식의 공간을 정확한 것으로 나눈 몫에서 $\mathbb R$ 로 가는 동형을 주고, 1 차에서 $0$ 이 아닌 군이 나온다.

# 정의

## 직접극한 정의

$X$ 를 국소 콤팩트 Hausdorff 공간이라 한다. 콤팩트 부분집합들을 포함으로 순서 짓고 다음 직접극한을 **콤팩트 지지 코호몰로지** 라 한다[^1].

$$
H_c^k(X;R)=\varinjlim H^k(X,X\setminus K;R)
$$

극한은 $X$ 의 콤팩트 부분집합 $K$ 에 걸친다. $K\subset K'$ 에서 $H^k(X,X\setminus K)\to H^k(X,X\setminus K')$ 이 유도되고, 극한은 이 사상들에 대한 것이다.

$X=\mathbb R$ 에서 $K=\lbrack -a,a\rbrack$ 로 잡으면 $\mathbb R\setminus K$ 는 반직선 둘이다. 쌍의 긴 [완전열](exact-sequences.md)에서 다음 부분을 본다.

$$
H^0(\mathbb R)\to H^0(\mathbb R\setminus K)\to H^1(\mathbb R,\mathbb R\setminus K)\to H^1(\mathbb R)=0
$$

여기서 $\mathbb Z\to\mathbb Z^2$ 가 대각사상이므로 $H^1(\mathbb R,\mathbb R\setminus K;\mathbb Z)\cong\mathbb Z$ 다. $a$ 를 키워도 이 군과 사상이 그대로이므로 $H_c^1(\mathbb R;\mathbb Z)\cong\mathbb Z$ 이고, 직관 절의 적분이 실계수에서 같은 군을 준다.

## 코사슬 판

특이 코사슬 $\varphi\in C^k(X;R)$ 의 **지지(support)** 는 $\varphi$ 가 $0$ 이 아닌 값을 주는 단체들이 덮는 집합의 폐포다. 지지가 콤팩트인 코사슬들은 부분복합체를 이루고 그 코호몰로지가 $H_c^\ast(X;R)$ 와 같다.

매끄러운 다양체에서는 지지가 콤팩트한 [미분형식](differential-forms.md)의 de Rham 복합체가 실계수 판을 준다.

# 성질

## 콤팩트 공간

$X$ 가 콤팩트이면 $K=X$ 가 극한의 최대 원소이므로 $H_c^k(X;R)=H^k(X;R)$ 다.

## 함자성

열린 포함 $U\hookrightarrow X$ 는 $H_c^k(U;R)\to H_c^k(X;R)$ 을 유도한다. 콤팩트 지지 코사슬을 $X$ 에서 $0$ 으로 늘리면 지지가 그대로 콤팩트하다. 보통 코호몰로지의 사상이 반대 방향인 것과 다르다.

고유사상(proper map), 곧 콤팩트 집합의 역상이 콤팩트인 연속사상에 대해서는 보통 코호몰로지처럼 반변으로 움직인다.

## 유클리드 공간

$H_c^k(\mathbb R^n;R)$ 은 $k=n$ 에서 $R$ 이고 나머지 차수에서 $0$ 이다. 정의의 극한에서 $K$ 를 공으로 잡으면 $H^k(\mathbb R^n,\mathbb R^n\setminus K;R)$ 이 구면의 축소 코호몰로지 $\tilde H^{k-1}(S^{n-1};R)$ 과 같아지고, 포함사상이 유도하는 사상이 모두 동형이기 때문이다.

보통 코호몰로지는 $k=0$ 에서만 $R$ 이므로 두 이론이 다르다.

## 열린 부분집합의 완전열

$U$ 가 $X$ 의 열린 집합이고 $Z=X\setminus U$ 가 닫힌 집합이면 다음 긴 완전열이 있다.

$$
\cdots\to H_c^k(U;R)\to H_c^k(X;R)\to H_c^k(Z;R)\to H_c^{k+1}(U;R)\to\cdots
$$

## 비콤팩트 쌍대성

$M$ 이 유향 $n$ 차원 다양체이면 콤팩트가 아니어도 모든 $k$ 에서 $H_c^k(M;R)\cong H_{n-k}(M;R)$ 다.

$M=\mathbb R^n$ 에서 좌변은 $k=n$ 에서 $R$ 이고 우변은 $H_0=R$ 이므로 양쪽이 맞는다.

# 활용

- Poincaré 쌍대성 정리의 증명이 이 이론으로 진술을 넓혀 열린 집합마다 귀납을 돌린다. 좌표 근방에서 확인한 뒤 Mayer–Vietoris 열과 직접극한으로 전체로 옮긴다.
- [층 코호몰로지](sheaf-cohomology.md)에서 콤팩트 지지 코호몰로지가 고유 직상 함자(proper direct image functor)의 유도 함자(derived functor)로 나온다. Verdier 쌍대성(Verdier duality)은 Poincaré 쌍대성을 층에 대해 일반화한 것이다.
- 비콤팩트 다양체의 Euler 지표를 콤팩트 지지 코호몰로지의 교대합으로 정의한다. 이 정의는 열린 집합으로 자르면 더해지므로 포함–배제가 성립한다.

[^1]: A. Hatcher, *Algebraic Topology*, Cambridge University Press (2002), 3.3절. 콤팩트 지지 코호몰로지의 정의, 유클리드 공간의 계산과 비콤팩트 쌍대성 정리가 이 절에 있다.

# 연관 문서

## 선수지식

- [코호몰로지](cohomology.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebraic_topology #topology #differential_geometry
