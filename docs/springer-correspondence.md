# Springer 대응

# 개요

**Springer 대응(Springer correspondence)** 은 복소 환원군의 [Weyl 군](weyl-groups.md)의 기약표현을 멱영 원소의 켤레류와 짝짓는 대응이다. $3\times 3$ 복소 멱영행렬은 Jordan 블록의 크기에 따라 세 켤레류 $(3)$, $(2,1)$, $(1,1,1)$ 로 나뉘고, $S_3$ 의 기약표현도 자명 표현, 차원 $2$ 인 표현, 부호 표현의 셋이다. 두 목록은 모두 $3$ 의 분할로 적힌다. 멱영행렬 $e$ 가 보존하는 완전 깃발 전체의 코호몰로지에 $S_3$ 이 작용해 그 꼭대기 차수에 나타나는 기약표현으로 두 목록이 짝지어진다.

# 직관

$e$ 를 $e_2$ 를 $e_1$ 로 보내고 $e_1$, $e_3$ 을 $0$ 으로 보내는 $3\times 3$ 행렬이라 한다. Jordan 블록의 크기가 $2,1$ 이다. $\mathbb C^3$ 의 완전 깃발 $V_1\subset V_2$ 가운데 $eV_1\subset V_1$, $eV_2\subset V_2$ 인 것을 모은다. $e$ 의 핵은 $\langle e_1,e_3\rangle$ 이고 상은 $\langle e_1\rangle$ 이다.

$V_1$ 이 핵에 들어 있지 않으면 $eV_1=\langle e_1\rangle$ 이 $V_1$ 에 들어 있어야 하므로 $V_1=\langle e_1\rangle$ 인데, 이것은 핵에 들어 있다. 그래서 $V_1$ 은 핵 안의 직선이다. $V_2$ 는 핵 자체이거나 $e_1$ 을 포함하는 평면이다. 앞의 경우는 $V_1$ 을 핵 안에서 고르는 사영직선이고, 뒤의 경우는 $V_1=V_2\cap\langle e_1,e_3\rangle=\langle e_1\rangle$ 이 정해지고 $V_2$ 를 고르는 사영직선이다.

두 사영직선은 $(V_1,V_2)=(\langle e_1\rangle,\langle e_1,e_3\rangle)$ 한 점에서 만난다. 이 공간의 코호몰로지는 차수 $0$ 에 $1$ 차원, 차수 $2$ 에 $2$ 차원이다. 차수 $2$ 의 두 차원은 두 사영직선에서 하나씩 오고, Springer 의 구성에서는 $S_3$ 이 이 $2$ 차원 공간에 차원 $2$ 인 기약표현으로 작용한다.

$e=0$ 이면 모든 깃발이 남아 [깃발다양체](flag-varieties.md) 전체이고, 그 꼭대기 차수 $6$ 의 $1$ 차원에 $S_3$ 이 부호 표현으로 작용한다. $e$ 가 크기 $3$ 인 블록 하나이면 보존되는 깃발은 $\langle e_1\rangle\subset\langle e_1,e_2\rangle$ 하나뿐이고, 차수 $0$ 에 자명 표현이 남는다.

# 정의

## 멱영 궤도와 성분군

$G$ 는 복소 연결 환원군, $\mathfrak g$ 는 그 [Lie 대수](lie-algebras.md), $W$ 는 Weyl 군이다. $\mathfrak g$ 의 멱영 원소 $e$ 의 $G$ 켤레 궤도를 **멱영 궤도(nilpotent orbit)** 라 하고, 중심화군 $Z_G(e)$ 를 그 단위원 성분으로 나눈 유한군 $A(e)$ 를 **성분군(component group)** 이라 한다. $G=\mathrm{GL}(n)$ 이면 멱영 궤도는 Jordan 블록 크기의 분할 $\lambda$ 로 적히고, 모든 $A(e)$ 가 자명하다.

## Springer 섬유

$\mathcal B$ 는 $G$ 의 Borel 부분대수 전체의 다양체, 곧 깃발다양체다. 멱영 원소 $e$ 의 **Springer 섬유(Springer fiber)** 는 다음 닫힌 부분다양체다.

$$
\mathcal B_e=\lbrace\mathfrak b\in\mathcal B:e\in\mathfrak b\rbrace
$$

$\mathrm{GL}(n)$ 에서 $\mathfrak b$ 는 완전 깃발을 보존하는 행렬 전체이므로 $\mathcal B_e$ 는 $e$ 가 보존하는 완전 깃발 전체다. 직관 절의 두 사영직선이 $\lambda=(2,1)$ 의 Springer 섬유다.

## Springer 대응

$W$ 는 각 $\mathcal B_e$ 의 코호몰로지 $H^\ast(\mathcal B_e,\mathbb C)$ 에 작용하고, 이 작용은 $A(e)$ 의 작용과 교환한다[^1]. $d_e=\dim\mathcal B_e$ 라 하면 꼭대기 차수를 다음처럼 가른다.

$$
H^{2d_e}(\mathcal B_e)=\bigoplus V_{e,\varphi}\otimes\varphi
$$

직합은 $A(e)$ 의 기약표현 $\varphi$ 에 걸친다. **Springer 대응** 은 $V_{e,\varphi}\ne 0$ 인 쌍 $(\mathcal O_e,\varphi)$ 에 $W$ 의 표현 $V_{e,\varphi}$ 를 대응시키는 사상이다.

# 성질

## 기약성과 전단사

$V_{e,\varphi}\ne 0$ 이면 $V_{e,\varphi}$ 는 $W$ 의 기약표현이다. $W$ 의 기약표현은 모두 이렇게 한 번씩 나타난다[^1]. 그래서 Springer 대응은 $\mathrm{Irr}\thinspace W$ 에서 쌍 $(\mathcal O,\varphi)$ 전체의 부분집합으로 가는 단사다.

$\mathrm{SL}(2)$ 에서 정칙 멱영 원소의 성분군은 중심 $\lbrace\pm 1\rbrace$ 에서 온 위수 $2$ 의 군이다. 쌍은 영 궤도의 자명 표현, 정칙 궤도의 자명 표현과 부호 표현으로 셋이지만 $W=S_2$ 의 기약표현은 둘이므로, 정칙 궤도와 부호 표현의 쌍은 대응에 나타나지 않는다.

## 일반선형군

$G=\mathrm{GL}(n)$ 이면 분할 $\lambda$ 의 궤도가 $S_n$ 의 기약표현 $\chi^\lambda$ 에 대응한다. $\dim\mathcal B_{e_\lambda}=n(\lambda)=\lambda_2+2\lambda_3+3\lambda_4+\cdots$ 이고, 차수를 무시한 $H^\ast(\mathcal B_{e_\lambda})$ 는 Young 부분군 $S_{\lambda_1}\times S_{\lambda_2}\times\cdots$ 의 자명 표현을 $S_n$ 으로 유도한 표현이다[^2].

차수까지 보면 $\chi^\mu$ 가 $H^{2i}(\mathcal B_{e_\lambda})$ 에 나타나는 횟수는 다음 다항식의 $t^i$ 의 계수다. $K_{\mu\lambda}(t)$ 는 [Hall–Littlewood 다항식](hall-littlewood-polynomials.md) 문서의 Kostka–Foulkes 다항식이다.

$$
\tilde K_{\mu\lambda}(t)=t^{n(\lambda)}K_{\mu\lambda}(t^{-1})
$$

직관 절의 $\lambda=(2,1)$ 에서는 $n(\lambda)=1$, $K_{(3),(2,1)}(t)=t$, $K_{(2,1),(2,1)}(t)=1$ 이므로 자명 표현이 차수 $0$ 에, $\chi^{(2,1)}$ 이 차수 $2$ 에 한 번씩 나타난다.

## Springer 분해와 편향층

멱영 원소 전체의 다양체 $\mathcal N$ 으로 가는 다음 사상을 Springer 분해(Springer resolution)라 한다.

$$
\begin{gathered}
\mu:\tilde{\mathcal N}=\lbrace(e,\mathfrak b):e\in\mathfrak b\rbrace\to\mathcal N\cr
(e,\mathfrak b)\mapsto e
\end{gathered}
$$

$\mu^{-1}(e)=\mathcal B_e$ 다. $\mu$ 는 고유하고 반소(semismall)이므로 $R\mu_\ast\mathbb C\lbrack\dim\mathcal N\rbrack$ 은 [편향층](perverse-sheaves.md)이고, 분해 정리로 다음 꼴이 된다[^3].

$$
R\mu_\ast\mathbb C_{\tilde{\mathcal N}}\lbrack\dim\mathcal N\rbrack\cong\bigoplus\mathrm{IC}(\overline{\mathcal O},\mathcal L_\varphi)\otimes V_{\mathcal O,\varphi}
$$

직합은 대응에 나타나는 쌍 $(\mathcal O,\varphi)$ 에 걸친다. $\mathcal L_\varphi$ 는 $\varphi$ 에 대응하는 $\mathcal O$ 위의 국소계다. 이 편향층의 자기준동형 대수가 $\mathbb C\lbrack W\rbrack$ 이고, 그 작용이 $W$ 의 Springer 섬유 코호몰로지 위 작용이다. 기약 성분과 $W$ 의 기약표현의 짝이 Springer 대응이다.

## Green 함수

$\mathbb F_q$ 위의 판본에서 $u$ 가 멱단 원소이고 $p$ 가 충분히 크면 [유한 Lie 형 군의 Green 함수](green-functions-finite-groups.md)는 다음 식이다[^1][^4].

$$
Q_{\mathbf T_w}(u)=\sum\mathrm{tr}\bigl(w\mid H^{2i}(\mathcal B_u)\bigr)\thinspace q^i
$$

합은 $i\ge0$ 에 걸친다. $\mathbf T_w$ 는 $w\in W$ 에 대응하는 원환면이다. $\mathrm{GL}(2)$ 에서 $u=1$ 이면 $\mathcal B_u=\mathbb P^1$ 이고 $W$ 가 차수 $0$ 에 자명, 차수 $2$ 에 부호로 작용하므로 $Q_{\mathbf T_1}(1)=1+q$, $Q_{\mathbf T_s}(1)=1-q$ 다.

# 활용

- Green 함수의 계산. 위 공식으로 유한 Lie 형 군의 멱단 원소 위 지표값을 Weyl 군의 표현론과 Springer 섬유의 기하로 계산한다.
- 일반화 Springer 대응. Lusztig 은 대응에 나타나지 않는 쌍 $(\mathcal O,\varphi)$ 을 Levi 부분군의 첨단 국소계(cuspidal local system)에서 유도한 상대 Weyl 군의 표현으로 분류했다[^5].
- 아핀 Hecke 대수의 표현. Kazhdan 과 Lusztig 은 Springer 섬유의 등변 K 이론 위에 아핀 Hecke 대수의 작용을 만들어 그 기약표현을 분류했다[^6].

[^1]: T. A. Springer, "Trigonometric sums, Green functions of finite groups and representations of Weyl groups", *Inventiones Mathematicae* 36 (1976), 173–207.

[^2]: C. De Concini and C. Procesi, "Symmetric functions, conjugacy classes and the flag variety", *Inventiones Mathematicae* 64 (1981), 203–219.

[^3]: W. Borho and R. MacPherson, "Représentations des groupes de Weyl et homologie d'intersection pour les variétés nilpotentes", *Comptes Rendus de l'Académie des Sciences Paris* 292 (1981), 707–710.

[^4]: D. Kazhdan, "Proof of Springer's hypothesis", *Israel Journal of Mathematics* 28 (1977), 272–286.

[^5]: G. Lusztig, "Intersection cohomology complexes on a reductive group", *Inventiones Mathematicae* 75 (1984), 205–272.

[^6]: D. Kazhdan and G. Lusztig, "Proof of the Deligne–Langlands conjecture for Hecke algebras", *Inventiones Mathematicae* 87 (1987), 153–215.

# 연관 문서

## 선수지식

- [깃발다양체](flag-varieties.md)
- [편향층](perverse-sheaves.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #group_theory #algebraic_topology #combinatorics
